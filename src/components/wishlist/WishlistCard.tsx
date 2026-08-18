'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingCart } from 'lucide-react';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { useCartStore } from '@/hooks/use-cart';
import { toast } from 'sonner';

export interface WishlistCardType {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
}

interface WishlistCardProps {
  product: WishlistCardType;
}

export function WishlistCard({ product }: WishlistCardProps) {
  const removeItem = useWishlistStore(state => state.removeItem);
  const addItem = useCartStore(state => state.addItem);

  const handleMoveToCart = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    removeItem(product.id);
    toast?.success?.(`${product.name} moved to bag`);
  };

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <Link href={`/product/${product.slug}`} className="relative h-64 w-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <Link href={`/product/${product.slug}`} className="font-bold text-base text-slate-900 dark:text-white line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-2">
          {product.name}
        </Link>
        <div className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 mb-5 mt-auto">
          ${product.price.toFixed(2)}
        </div>
        
        <div className="flex items-center gap-2.5">
          <button 
            onClick={handleMoveToCart}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Move to Bag
          </button>
          <button 
            onClick={() => removeItem(product.id)}
            className="p-3 border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/40 active:scale-90 transition-all"
            title="Remove from wishlist"
            aria-label="Remove from wishlist"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

