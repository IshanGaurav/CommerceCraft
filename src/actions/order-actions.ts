'use server';

import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';
import { isAdmin } from '@/lib/rbac';
import { logger, formatActionError } from '@/lib/logger';
import { idSchema, orderStatusSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function cancelOrder(orderId: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-order-cancel', 10, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(orderId);

    const order = await prisma.order.findUnique({
      where: { id: validId }
    });

    if (!order) return { success: false, error: 'Order not found' };
    if (order.userId !== userId) return { success: false, error: 'Unauthorized' };

    if (order.status !== 'PENDING' && order.status !== 'PROCESSING') {
      return { success: false, error: 'Order cannot be cancelled at this stage' };
    }

    await prisma.order.update({
      where: { id: validId },
      data: { status: 'CANCELLED' }
    });

    return { success: true };
  } catch (error) {
    logger.error('Failed to cancel order', error, { orderId });
    return { success: false, error: formatActionError(error, 'Internal server error') };
  }
}

export async function trackGuestOrder(orderId: string, email: string) {
  try {
    await enforceActionRateLimit('user-order-track', 15, 60000);

    const validId = idSchema.parse(orderId);
    const sanitizedEmail = sanitizeObject(email);
    if (!sanitizedEmail || typeof sanitizedEmail !== 'string') {
      return { success: false, error: 'Invalid email address' };
    }

    const order = await prisma.order.findUnique({
      where: { id: validId },
      include: {
        address: true,
        items: {
          include: { product: true }
        }
      }
    });

    if (!order) return { success: false, error: 'Order not found' };
    
    // Verify email matches the order address email
    if (order.address.email?.toLowerCase() !== sanitizedEmail.toLowerCase()) {
      return { success: false, error: 'Order not found or email does not match' };
    }

    return { success: true, order };
  } catch (error) {
    logger.error('Failed to track order', error, { orderId });
    return { success: false, error: formatActionError(error, 'Internal server error') };
  }
}

export async function updateOrderStatus(orderId: string, status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED') {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-order-status', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) return { success: false, error: 'Access Denied: Admin privileges required.' };

    const validId = idSchema.parse(orderId);
    const validStatus = orderStatusSchema.parse(status);

    const order = await prisma.order.update({
      where: { id: validId },
      data: { status: validStatus }
    });

    return { success: true, order };
  } catch (error) {
    logger.error('Failed to update order status', error, { orderId, status });
    return { success: false, error: formatActionError(error, 'Failed to update order status') };
  }
}
