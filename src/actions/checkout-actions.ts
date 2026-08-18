'use server';

import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';
import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { logger, formatActionError } from '@/lib/logger';
import { sendOrderConfirmationEmail } from '@/lib/email';
import { checkoutOrderSchema, idSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-01-27.acacia' as any }) : null;
const razorpay = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET 
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET }) 
  : null;

async function calculateSecureTotal(items: {id: string, quantity: number}[], couponCode?: string, shipping = 10, taxRate = 0.08) {
  let subtotal = 0;
  for (const item of items) {
    if (item.quantity <= 0) continue; // Prevent negative quantity exploits
    const product = await prisma.product.findUnique({ where: { id: item.id }});
    if (product && Number(product.price) >= 0) {
      subtotal += Number(product.price) * item.quantity;
    }
  }
  
  let discountAmount = 0;
  if (couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: couponCode.toUpperCase() }});
    if (coupon && coupon.isActive) {
      if (coupon.discountType === 'PERCENTAGE') {
        discountAmount = (subtotal * Number(coupon.discountValue)) / 100;
      } else if (coupon.discountType === 'FLAT') {
        discountAmount = Math.min(subtotal, Number(coupon.discountValue));
      }
    }
  }
  
  const taxAmount = Math.max(0, (subtotal - discountAmount) * taxRate);
  return Math.max(0, subtotal - discountAmount) + shipping + taxAmount;
}

export async function createPendingOrder(data: {
  items: {id: string, quantity: number, price: number}[];
  address: { phone: string; street: string; city: string; state: string; zipCode: string; country: string };
  couponCode?: string;
  email: string;
}) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-checkout', 10, 60000);

    const userId = await getDbUserId();
    const sanitizedData = sanitizeObject(data);
    const validated = checkoutOrderSchema.parse(sanitizedData);
    
    // Always calculate on server to prevent spoofing
    const totalAmount = await calculateSecureTotal(validated.items, validated.couponCode);

    // Save Address
    const address = await prisma.address.create({
      data: {
        userId: userId || undefined,
        email: validated.email,
        phone: validated.address.phone,
        street: validated.address.street,
        city: validated.address.city,
        state: validated.address.state,
        postalCode: validated.address.zipCode,
        country: validated.address.country,
        isDefault: true,
      }
    });

    // Create Order
    const order = await prisma.order.create({
      data: {
        userId: userId || undefined,
        status: 'PENDING',
        total: totalAmount,
        addressId: address.id,
        items: {
          create: validated.items.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: {
        items: {
          include: { product: true }
        }
      }
    });

    if (validated.couponCode) {
      await prisma.coupon.update({
        where: { code: validated.couponCode.toUpperCase() },
        data: { usedCount: { increment: 1 } }
      });
    }

    return { success: true, orderId: order.id, totalAmount };
  } catch (error) {
    logger.error('Failed to create order', error, { email: data.email });
    return { success: false, error: formatActionError(error, 'Failed to create order') };
  }
}

export async function createStripeIntent(amount: number) {
  if (!(await verifyServerActionOrigin())) {
    return { success: false, error: 'CSRF verification failed.' };
  }
  await enforceActionRateLimit('user-payment-intent', 15, 60000);

  if (!stripe) return { success: false, error: 'Stripe is not configured' };
  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    return { success: false, error: 'Invalid payment amount' };
  }
  
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // cents
      currency: 'usd',
    });
    return { success: true, clientSecret: paymentIntent.client_secret };
  } catch (error) {
    logger.error('Stripe payment intent error', error, { amount });
    return { success: false, error: formatActionError(error, 'Failed to create payment intent') };
  }
}

export async function createRazorpayOrder(amount: number) {
  if (!(await verifyServerActionOrigin())) {
    return { success: false, error: 'CSRF verification failed.' };
  }
  await enforceActionRateLimit('user-payment-intent', 15, 60000);

  if (!razorpay) return { success: false, error: 'Razorpay is not configured' };
  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    return { success: false, error: 'Invalid payment amount' };
  }
  
  try {
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // paise
      currency: 'INR',
    });
    return { success: true, orderId: order.id };
  } catch (error) {
    logger.error('Razorpay order error', error, { amount });
    return { success: false, error: formatActionError(error, 'Failed to create Razorpay order') };
  }
}

export async function completeOrderAndNotify(orderId: string, email: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-order-complete', 10, 60000);

    const validOrderId = idSchema.parse(orderId);
    const sanitizedEmail = sanitizeObject(email);
    if (!sanitizedEmail || typeof sanitizedEmail !== 'string') {
      return { success: false, error: 'Invalid email' };
    }

    const userId = await getDbUserId();

    const order = await prisma.$transaction(async (tx) => {
      // 1. Update order status to PROCESSING
      const updatedOrder = await tx.order.update({
        where: { id: validOrderId },
        data: { status: 'PROCESSING' },
        include: {
          items: {
            include: { product: true },
          },
        },
      });

      // 2. Atomically decrement inventory for all purchased items with stock underflow protection
      for (const item of updatedOrder.items) {
        await tx.product.updateMany({
          where: {
            id: item.productId,
            inventory: { gte: item.quantity }, // Prevents negative inventory under concurrent load
          },
          data: {
            inventory: { decrement: item.quantity },
          },
        });
      }

      // 3. Clear customer shopping cart upon successful order placement
      if (userId) {
        await tx.cart.deleteMany({ where: { userId } });
      }

      return updatedOrder;
    });

    // Prepare Invoice Email
    const emailItems = order.items.map(item => ({
      productName: item.product.name,
      quantity: item.quantity,
      price: Number(item.price)
    }));

    await sendOrderConfirmationEmail(sanitizedEmail, order.id, Number(order.total), emailItems);

    return { success: true };
  } catch (error) {
    logger.error('Failed to complete order', error, { orderId, email });
    return { success: false, error: formatActionError(error, 'Failed to complete order') };
  }
}
