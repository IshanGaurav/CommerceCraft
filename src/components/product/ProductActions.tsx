'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Heart, Sparkles } from 'lucide-react';
import { useCartStore } from '@/hooks/use-cart';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { toast } from 'sonner';
import { StockIndicator } from '@/components/ui/StockIndicator';
import { EstimatedDelivery } from '@/components/ui/EstimatedDelivery';

interface ProductActionsProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    image: string;
    inventory: number;
  };
}

export function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = wishlistItems.includes(product.id);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
      quantity,
    });
    toast?.success?.(`${product.name} added to cart!`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    if (!isWishlisted) {
      toast?.success?.(`${product.name} saved to wishlist!`);
    } else {
      toast?.info?.(`${product.name} removed from wishlist`);
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Quantity Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/80 dark:border-slate-800/80">
        <span className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          Quantity
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-2xl border border-slate-200/80 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-900 overflow-hidden h-12 w-36 shadow-xs">
            <button 
              disabled={quantity <= 1}
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="flex-1 h-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors disabled:opacity-40 active:scale-90"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="flex-1 text-center font-extrabold text-slate-900 dark:text-white border-x border-slate-200/60 dark:border-slate-800/60 h-full flex items-center justify-center text-base">
              {quantity}
            </span>
            <button 
              disabled={quantity >= product.inventory}
              onClick={() => setQuantity(q => Math.min(product.inventory, q + 1))}
              className="flex-1 h-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors disabled:opacity-40 active:scale-90"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <StockIndicator inventory={product.inventory} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
        <button 
          onClick={handleAddToCart}
          disabled={product.inventory === 0}
          className="group relative flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_auto] text-white h-14 rounded-2xl font-bold text-base shadow-xl shadow-indigo-500/25 transition-all duration-300 hover:bg-[position:right_center] hover:scale-102 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <ShoppingBag className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          {product.inventory === 0 ? 'Out of Stock' : 'Add to Shopping Bag'}
          {product.inventory > 0 && <Sparkles className="h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity" />}
        </button>
        
        <button 
          onClick={handleToggleWishlist}
          className={`flex h-14 w-full sm:w-16 items-center justify-center rounded-2xl border transition-all duration-300 active:scale-95 ${
            isWishlisted 
              ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-lg shadow-rose-500/15 dark:bg-rose-950/40 dark:border-rose-800/60 dark:text-rose-400 scale-105' 
              : 'border-slate-200/80 bg-slate-50 hover:bg-white hover:border-slate-300 hover:shadow-md text-slate-600 dark:border-slate-800/80 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-400'
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className={`h-6 w-6 transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110 animate-bounce' : 'hover:scale-110'}`} style={{ animationIterationCount: isWishlisted ? 1 : undefined }} />
        </button>
      </div>

      <EstimatedDelivery className="mt-6" />
    </div>
  );
}

