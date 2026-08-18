'use server';

import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';
import { logger, formatActionError } from '@/lib/logger';
import { syncCartSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

interface SyncItem {
  id: string; // product id
  quantity: number;
}

// Push local cart to DB
export async function syncCart(localItems: SyncItem[]) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-cart-sync', 30, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Not authenticated' };

    const sanitizedItems = sanitizeObject(localItems);
    const validatedItems = syncCartSchema.parse(sanitizedItems);

    // Find or create cart
    let cart = await prisma.cart.findUnique({
      where: { userId }
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId }
      });
    }

    // Get current DB items
    const dbItems = await prisma.cartItem.findMany({
      where: { cartId: cart.id }
    });

    // Merge logic: Combine quantities for same products
    const itemsMap = new Map<string, number>();
    
    // Add DB items to map
    for (const item of dbItems) {
      itemsMap.set(item.productId, item.quantity);
    }
    
    // Merge local items
    for (const item of validatedItems) {
      if (item.quantity <= 0) continue; // Prevent zero/negative qty
      const existingQty = itemsMap.get(item.id) || 0;
      itemsMap.set(item.id, existingQty + item.quantity);
    }

    // Clear existing cart items
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id }
    });

    // Insert merged
    const insertData = Array.from(itemsMap.entries()).map(([productId, quantity]) => ({
      cartId: cart!.id,
      productId,
      quantity
    }));

    if (insertData.length > 0) {
      await prisma.cartItem.createMany({
        data: insertData
      });
    }

    return { success: true };
  } catch (error) {
    logger.error('Failed to sync cart', error);
    return { success: false, error: formatActionError(error, 'Failed to sync cart') };
  }
}

// Fetch DB cart on login
export async function fetchUserCart() {
  try {
    await enforceActionRateLimit('user-cart-fetch', 60, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, data: null };

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!cart) return { success: true, data: [] };

    // Format for Zustand
    const formatted = cart.items.map(item => ({
      id: item.productId,
      name: item.product.name,
      slug: item.product.slug,
      price: Number(item.product.price),
      image: item.product.images[0] || '',
      quantity: item.quantity
    }));

    return { success: true, data: formatted };
  } catch (error) {
    logger.error('Failed to fetch user cart', error);
    return { success: false, error: formatActionError(error, 'Failed to fetch cart') };
  }
}

// Validate Coupon
export async function validateCoupon(code: string) {
  try {
    await enforceActionRateLimit('user-coupon-validate', 20, 60000);

    const sanitizedCode = sanitizeObject(code);
    if (!sanitizedCode || typeof sanitizedCode !== 'string') {
      return { success: false, error: 'Invalid coupon code' };
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: sanitizedCode.toUpperCase() }
    });

    if (!coupon) return { success: false, error: 'Invalid coupon code' };
    if (!coupon.isActive) return { success: false, error: 'Coupon is no longer active' };
    
    if (coupon.expiryDate && new Date() > coupon.expiryDate) {
      return { success: false, error: 'Coupon has expired' };
    }

    if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
      return { success: false, error: 'Coupon usage limit reached' };
    }

    return { 
      success: true, 
      coupon: {
        code: coupon.code,
        type: coupon.discountType,
        value: Number(coupon.discountValue)
      } 
    };
  } catch (error) {
    logger.error('Coupon validation error', error, { code });
    return { success: false, error: formatActionError(error, 'Failed to validate coupon') };
  }
}
