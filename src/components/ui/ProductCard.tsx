'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { useState, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { toast } from 'sonner';
import { StockIndicator } from '@/components/ui/StockIndicator';

// Dynamically import QuickViewModal so heavy modal and animation libraries are code-split out of product cards
const QuickViewModal = dynamic(
  () => import('@/components/product/QuickViewModal').then((mod) => mod.QuickViewModal),
  { ssr: false }
);

export interface ProductCardType {
  id: string;
  slug?: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string[];
  rating?: number;
  reviews?: number | { rating: number }[];
  badge?: string;
  inventory?: number;
}

interface ProductCardProps {
  product: ProductCardType;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const isWishlisted = wishlistItems.includes(product.id);

  // Memoize discount calculation to avoid unnecessary re-computation on re-renders
  const discountPercentage = useMemo(() => {
    return product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;
  }, [product.originalPrice, product.price]);

  // Memoize callback handlers
  const handleWishlistClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      toggleWishlist(product.id);
      if (!isWishlisted) {
        toast?.success?.(`${product.name} added to wishlist!`);
      } else {
        toast?.info?.(`${product.name} removed from wishlist`);
      }
    },
    [product.id, product.name, toggleWishlist, isWishlisted]
  );

  const handleQuickViewClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  }, []);

  return (
    <>
      <div 
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900/90 dark:hover:border-indigo-500/40 dark:hover:shadow-indigo-950/20"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-950/60">
          <Image
            src={(product.images && product.images.length > 0 ? product.images[0] : product.image) || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'}
            alt={product.name}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-xs font-bold tracking-wide text-white shadow-md shadow-indigo-600/30">
                {product.badge}
              </span>
            )}
            {discountPercentage && (
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-amber-500 to-red-500 px-2.5 py-0.5 text-xs font-bold text-white shadow-md shadow-amber-500/20">
                -{discountPercentage}%
              </span>
            )}
          </div>

          {/* Hover Actions */}
          <div className={`absolute right-3 top-3 flex flex-col gap-2 transition-all duration-300 ${isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0 pointer-events-none sm:pointer-events-auto sm:translate-x-0 sm:opacity-100'}`}>
            <button 
              onClick={handleWishlistClick}
              className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 ${
                isWishlisted 
                  ? 'bg-red-500 text-white shadow-red-500/30' 
                  : 'bg-white/90 text-slate-700 hover:bg-red-50 hover:text-red-500 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-red-950/50 dark:hover:text-red-400'
              }`}
              aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              aria-pressed={isWishlisted}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
            
            <button 
              onClick={handleQuickViewClick}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400"
              aria-label="Quick view product"
              title="Quick View"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Add Button */}
          <div className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none sm:pointer-events-auto'}`}>
            <Link
              href={`/product/${product.slug || product.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900/95 px-4 py-2.5 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-indigo-600 hover:shadow-indigo-600/30 active:scale-98 dark:bg-white/95 dark:text-slate-950 dark:hover:bg-indigo-500 dark:hover:text-white"
            >
              <ShoppingCart className="h-4 w-4" />
              View & Select
            </Link>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 dark:bg-amber-950/30">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-amber-900 dark:text-amber-300">{product.rating || '4.8'}</span>
            </div>
            <span className="text-xs font-medium text-slate-400">
              ({Array.isArray(product.reviews) ? product.reviews.length : (product.reviews || 12)} reviews)
            </span>
          </div>
          
          <Link 
            href={`/product/${product.slug || product.id}`} 
            className="mb-2 line-clamp-2 text-base font-bold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            {product.name}
          </Link>
          
          <div className="mt-auto flex items-baseline justify-between pt-3 border-t border-slate-100 dark:border-slate-800/60">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm font-medium text-slate-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {product.inventory !== undefined && (
              <StockIndicator inventory={product.inventory} isCompact />
            )}
          </div>
        </div>
      </div>

      <QuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={product}
      />
    </>
  );
}
