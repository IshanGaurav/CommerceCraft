'use client';

import { useEffect, useState } from 'react';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { getProductsByIds } from '@/actions/product-queries';
import { WishlistCard, WishlistCardType } from '@/components/wishlist/WishlistCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Heart } from 'lucide-react';

export function WishlistClient() {
  const itemIds = useWishlistStore(state => state.items);
  const [products, setProducts] = useState<WishlistCardType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const fetchProducts = async () => {
      if (itemIds.length === 0) {
        setProducts([]);
        setIsLoading(false);
        return;
      }
      
      try {
        const fetched = await getProductsByIds(itemIds);
        setProducts(fetched);
      } catch (err) {
        console.error('Failed to fetch wishlist products', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [itemIds, isMounted]);

  if (!isMounted || isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {[1, 2, 3, 4].map(n => (
          <div key={n} className="space-y-4 rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800/80">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="mt-8">
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save items you love to your personal wishlist and come back to review them anytime."
          actionText="Discover Products"
          actionHref="/categories"
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 mt-8">
      {products.map(p => (
        <WishlistCard key={p.id} product={p} />
      ))}
    </div>
  );
}

