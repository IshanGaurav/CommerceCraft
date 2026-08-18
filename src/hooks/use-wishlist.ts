import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface WishlistState {
  items: string[]; // store product IDs
  toggleItem: (id: string) => void;
  removeItem: (id: string) => void;
  hasItem: (id: string) => boolean;
  clearWishlist: () => void;
  setWishlist: (items: string[]) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (id) => {
        const currentItems = get().items;
        if (currentItems.includes(id)) {
          set({ items: currentItems.filter((i) => i !== id) });
        } else {
          set({ items: [...currentItems, id] });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i !== id) });
      },
      hasItem: (id) => get().items.includes(id),
      clearWishlist: () => set({ items: [] }),
      setWishlist: (items) => set({ items }),
    }),
    {
      name: 'commerce-wishlist-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
