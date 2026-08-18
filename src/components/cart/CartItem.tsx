'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore, CartItem as ICartItem } from '@/hooks/use-cart';

interface CartItemProps {
  item: ICartItem;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const removeItem = useCartStore(state => state.removeItem);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 py-6 group transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-900/40 rounded-2xl px-3 -mx-3">
      <Link href={`/product/${item.slug}`} className="relative h-28 w-28 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0 border border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-transform duration-300 group-hover:scale-105">
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </Link>
      
      <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between w-full gap-4">
        <div>
          <Link href={`/product/${item.slug}`} className="font-bold text-lg text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            {item.name}
          </Link>
          <div className="text-slate-500 dark:text-slate-400 font-semibold mt-1 text-sm">${item.price.toFixed(2)} each</div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
          <div className="flex items-center border border-slate-200/80 dark:border-slate-800/80 rounded-xl overflow-hidden h-10 bg-white dark:bg-slate-900 shadow-2xs">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-3 h-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 active:scale-90"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="px-3.5 h-full flex items-center justify-center font-bold text-sm text-slate-900 dark:text-white border-x border-slate-200/60 dark:border-slate-800/60 min-w-[2.5rem]">
              {item.quantity}
            </span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-3 h-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 active:scale-90"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="font-extrabold text-lg text-slate-900 dark:text-white w-24 text-right">
            ${(item.price * item.quantity).toFixed(2)}
          </div>

          <button 
            onClick={() => removeItem(item.id)}
            className="p-2.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-all rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 active:scale-90"
            title="Remove item"
            aria-label="Remove item"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

