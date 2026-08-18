import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  id: string; // product id
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
}

export type CartCoupon = {
  code: string;
  type: 'PERCENTAGE' | 'FLAT';
  value: number;
};

interface CartState {
  items: CartItem[];
  coupon: CartCoupon | null;
  
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
  
  applyCoupon: (coupon: CartCoupon) => void;
  removeCoupon: () => void;
  
  getCartTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      
      addItem: (item) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((i) => i.id === item.id);
        
        const qtyToAdd = item.quantity || 1;

        if (existingItem) {
          set({
            items: currentItems.map((i) => 
              i.id === item.id ? { ...i, quantity: i.quantity + qtyToAdd } : i
            ),
          });
        } else {
          set({ items: [...currentItems, { ...item, quantity: qtyToAdd }] });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) => 
            i.id === id ? { ...i, quantity } : i
          ),
        });
      },
      clearCart: () => set({ items: [], coupon: null }),
      setCart: (items) => set({ items }),
      
      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),
      
      getCartTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'commerce-cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
