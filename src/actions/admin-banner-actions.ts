'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { isAdmin as verifyAdmin } from '@/lib/rbac';
import { logger, formatActionError } from '@/lib/logger';
import { bannerSchema, idSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function createBanner(data: {
  title: string;
  imageUrl: string;
  link?: string;
  position: number;
  startDate?: Date | null;
  endDate?: Date | null;
  isActive: boolean;
}) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-banner', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const sanitizedData = sanitizeObject(data);
    const validated = bannerSchema.parse(sanitizedData);

    const banner = await prisma.banner.create({
      data: {
        title: validated.title,
        imageUrl: validated.imageUrl,
        link: validated.link || null,
        position: validated.position,
        startDate: validated.startDate,
        endDate: validated.endDate,
        isActive: validated.isActive
      }
    });

    revalidatePath('/admin/banners');
    revalidatePath('/'); // Revalidate homepage
    return { success: true, bannerId: banner.id };
  } catch (error) {
    logger.error('Failed to create banner', error, { title: data.title });
    return { success: false, error: formatActionError(error, 'Failed to create banner') };
  }
}

export async function updateBanner(id: string, data: {
  title: string;
  imageUrl: string;
  link?: string;
  position: number;
  startDate?: Date | null;
  endDate?: Date | null;
  isActive: boolean;
}) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-banner', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(id);
    const sanitizedData = sanitizeObject(data);
    const validated = bannerSchema.parse(sanitizedData);

    await prisma.banner.update({
      where: { id: validId },
      data: {
        title: validated.title,
        imageUrl: validated.imageUrl,
        link: validated.link || null,
        position: validated.position,
        startDate: validated.startDate,
        endDate: validated.endDate,
        isActive: validated.isActive
      }
    });

    revalidatePath('/admin/banners');
    revalidatePath('/'); // Revalidate homepage
    return { success: true };
  } catch (error) {
    logger.error('Failed to update banner', error, { bannerId: id });
    return { success: false, error: formatActionError(error, 'Failed to update banner') };
  }
}

export async function toggleBannerStatus(id: string, isActive: boolean) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-banner', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(id);

    await prisma.banner.update({
      where: { id: validId },
      data: { isActive: Boolean(isActive) }
    });

    revalidatePath('/admin/banners');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    logger.error('Failed to toggle banner status', error, { bannerId: id, isActive });
    return { success: false, error: formatActionError(error, 'Failed to update banner') };
  }
}

export async function deleteBanner(id: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-banner', 30, 60000);

    const isAdmin = await verifyAdmin();
    if (!isAdmin) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(id);

    await prisma.banner.delete({
      where: { id: validId }
    });

    revalidatePath('/admin/banners');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete banner', error, { bannerId: id });
    return { success: false, error: formatActionError(error, 'Failed to delete banner') };
  }
}
