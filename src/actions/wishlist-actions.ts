'use server';

import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';
import { logger, formatActionError } from '@/lib/logger';
import { syncWishlistSchema } from '@/types/zod-schemas';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function syncWishlist(localIds: string[]) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('user-wishlist-sync', 30, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, error: 'Not authenticated' };

    const sanitizedIds = sanitizeObject(localIds);
    const validatedIds = syncWishlistSchema.parse(sanitizedIds);

    let wishlist = await prisma.wishlist.findUnique({
      where: { userId }
    });

    if (!wishlist) {
      wishlist = await prisma.wishlist.create({
        data: { userId }
      });
    }

    const dbItems = await prisma.wishlistItem.findMany({
      where: { wishlistId: wishlist.id }
    });

    // Merge logic: Combine unique IDs
    const idSet = new Set<string>();
    
    // Add DB items
    dbItems.forEach(item => idSet.add(item.productId));
    
    // Add local items
    validatedIds.forEach(id => idSet.add(id));

    // Clear existing
    await prisma.wishlistItem.deleteMany({
      where: { wishlistId: wishlist.id }
    });

    // Insert merged
    const insertData = Array.from(idSet).map(productId => ({
      wishlistId: wishlist!.id,
      productId
    }));

    if (insertData.length > 0) {
      await prisma.wishlistItem.createMany({
        data: insertData
      });
    }

    return { success: true };
  } catch (error) {
    logger.error('Failed to sync wishlist', error);
    return { success: false, error: formatActionError(error, 'Failed to sync wishlist') };
  }
}

export async function fetchUserWishlist() {
  try {
    await enforceActionRateLimit('user-wishlist-fetch', 60, 60000);

    const userId = await getDbUserId();
    if (!userId) return { success: false, data: [] };

    const wishlist = await prisma.wishlist.findUnique({
      where: { userId },
      include: {
        items: true
      }
    });

    if (!wishlist) return { success: true, data: [] };

    const formatted = wishlist.items.map(item => item.productId);

    return { success: true, data: formatted };
  } catch (error) {
    logger.error('Failed to fetch user wishlist', error);
    return { success: false, error: formatActionError(error, 'Failed to fetch wishlist') };
  }
}
