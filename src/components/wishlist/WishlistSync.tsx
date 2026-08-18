'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect, useRef } from 'react';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { syncWishlist, fetchUserWishlist } from '@/actions/wishlist-actions';

export function WishlistSync() {
  const { isSignedIn, userId } = useAuth();
  const wishlistItems = useWishlistStore(state => state.items);
  const setWishlist = useWishlistStore(state => state.setWishlist);
  
  const prevUserId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const handleSync = async () => {
      if (isSignedIn && userId) {
        if (prevUserId.current === null || prevUserId.current === undefined) {
          // Just logged in
          if (wishlistItems.length > 0) {
            await syncWishlist(wishlistItems);
          }
          
          const res = await fetchUserWishlist();
          if (res.success && res.data) {
            setWishlist(res.data);
          }
        } else {
          // Normal state update while logged in
          await syncWishlist(wishlistItems);
        }
      }
      prevUserId.current = userId;
    };

    const timeout = setTimeout(() => {
      handleSync();
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isSignedIn, userId, wishlistItems, setWishlist]);

  return null;
}
