'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { isAdmin as verifyAdmin } from '@/lib/rbac';
import { logger, formatActionError } from '@/lib/logger';
import { couponSchema, idSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function createCoupon(data: {
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT';
  discountValue: number;
  maxUses?: number;
  expiryDate?: Date;
}) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-coupon', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const sanitizedData = sanitizeObject(data);
    const validated = couponSchema.parse(sanitizedData);

    const coupon = await prisma.coupon.create({
      data: {
        code: validated.code.toUpperCase(),
        discountType: validated.discountType,
        discountValue: validated.discountValue,
        maxUses: validated.maxUses || null,
        expiryDate: validated.expiryDate || null,
      }
    });

    revalidatePath('/admin/coupons');
    return { success: true, couponId: coupon.id };
  } catch (error) {
    logger.error('Failed to create coupon', error, { code: data.code });
    return { success: false, error: formatActionError(error, 'Failed to create coupon') };
  }
}

export async function toggleCouponStatus(id: string, isActive: boolean) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-coupon', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(id);

    await prisma.coupon.update({
      where: { id: validId },
      data: { isActive: Boolean(isActive) }
    });

    revalidatePath('/admin/coupons');
    return { success: true };
  } catch (error) {
    logger.error('Failed to toggle coupon status', error, { couponId: id, isActive });
    return { success: false, error: formatActionError(error, 'Failed to update coupon') };
  }
}

export async function deleteCoupon(id: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-coupon', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(id);

    await prisma.coupon.delete({
      where: { id: validId }
    });

    revalidatePath('/admin/coupons');
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete coupon', error, { couponId: id });
    return { success: false, error: formatActionError(error, 'Failed to delete coupon') };
  }
}
