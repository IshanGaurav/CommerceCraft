'use client';

import { useAuth } from '@clerk/nextjs';
import { useEffect, useRef } from 'react';
import { useCartStore } from '@/hooks/use-cart';
import { syncCart, fetchUserCart } from '@/actions/cart-actions';

export function CartSync() {
  const { isSignedIn, userId } = useAuth();
  const cartItems = useCartStore(state => state.items);
  const setCart = useCartStore(state => state.setCart);
  
  // Keep track of previous auth state to detect the *moment* of login
  const prevUserId = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const handleSync = async () => {
      if (isSignedIn && userId) {
        // Did we just log in?
        if (prevUserId.current === null || prevUserId.current === undefined) {
          // If we had local items, push them to DB.
          if (cartItems.length > 0) {
            const syncPayload = cartItems.map(i => ({ id: i.id, quantity: i.quantity }));
            await syncCart(syncPayload);
          }
          
          // Now fetch the fully merged DB cart back down
          const res = await fetchUserCart();
          if (res.success && res.data) {
            setCart(res.data);
          }
        } else {
          // Normal state update while logged in: just push to DB silently
          const syncPayload = cartItems.map(i => ({ id: i.id, quantity: i.quantity }));
          await syncCart(syncPayload);
        }
      }
      prevUserId.current = userId;
    };

    // Debounce the sync to avoid slamming the DB on rapid qty clicks
    const timeout = setTimeout(() => {
      handleSync();
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isSignedIn, userId, cartItems, setCart]);

  return null; // Renderless component
}
