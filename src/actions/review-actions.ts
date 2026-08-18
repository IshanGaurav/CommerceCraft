'use server';

import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';
import { revalidatePath } from 'next/cache';
import { logger, formatActionError } from '@/lib/logger';
import { reviewSchema, reviewUpdateSchema, idSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function createReview(data: {
  productId: string;
  rating: number;
  comment: string;
  images: string[];
}) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-review', 10, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Must be logged in to review' };

    const sanitizedData = sanitizeObject(data);
    const validated = reviewSchema.parse(sanitizedData);

    // Check if user already reviewed this product
    const existingReview = await prisma.review.findFirst({
      where: { productId: validated.productId, userId }
    });
    
    if (existingReview) {
      return { success: false, error: 'You have already reviewed this product' };
    }

    // Check if verified purchase
    const hasPurchased = await prisma.order.findFirst({
      where: {
        userId,
        status: { in: ['SHIPPED', 'DELIVERED', 'PROCESSING'] },
        items: {
          some: { productId: validated.productId }
        }
      }
    });

    await prisma.review.create({
      data: {
        productId: validated.productId,
        userId,
        rating: validated.rating,
        comment: validated.comment,
        images: validated.images,
        isVerifiedPurchase: !!hasPurchased
      }
    });

    revalidatePath(`/product/[slug]`, 'page');
    return { success: true };
  } catch (error) {
    logger.error('Failed to create review', error, { productId: data.productId });
    return { success: false, error: formatActionError(error, 'Failed to submit review') };
  }
}

export async function updateReview(reviewId: string, data: { rating: number; comment: string; images: string[] }) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-review', 10, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(reviewId);
    const sanitizedData = sanitizeObject(data);
    const validated = reviewUpdateSchema.parse(sanitizedData);

    const review = await prisma.review.findUnique({ where: { id: validId } });
    if (!review || review.userId !== userId) return { success: false, error: 'Unauthorized' };

    await prisma.review.update({
      where: { id: validId },
      data: {
        rating: validated.rating,
        comment: validated.comment,
        images: validated.images
      }
    });

    revalidatePath(`/product/[slug]`, 'page');
    return { success: true };
  } catch (error) {
    logger.error('Failed to update review', error, { reviewId });
    return { success: false, error: formatActionError(error, 'Failed to update review') };
  }
}

export async function deleteReview(reviewId: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-review', 10, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Unauthorized' };

    const validId = idSchema.parse(reviewId);

    const review = await prisma.review.findUnique({ where: { id: validId } });
    if (!review || review.userId !== userId) return { success: false, error: 'Unauthorized' };

    await prisma.review.delete({ where: { id: validId } });

    revalidatePath(`/product/[slug]`, 'page');
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete review', error, { reviewId });
    return { success: false, error: formatActionError(error, 'Failed to delete review') };
  }
}

export async function toggleReviewLike(reviewId: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-review-like', 30, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Must be logged in to like reviews' };

    const validId = idSchema.parse(reviewId);

    const existingLike = await prisma.reviewLike.findUnique({
      where: {
        reviewId_userId: { reviewId: validId, userId }
      }
    });

    if (existingLike) {
      await prisma.reviewLike.delete({
        where: { id: existingLike.id }
      });
    } else {
      await prisma.reviewLike.create({
        data: { reviewId: validId, userId }
      });
    }

    revalidatePath(`/product/[slug]`, 'page');
    return { success: true };
  } catch (error) {
    logger.error('Failed to toggle review like', error, { reviewId });
    return { success: false, error: formatActionError(error, 'Failed to process like') };
  }
}
