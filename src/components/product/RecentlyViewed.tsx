'use client';

import { useEffect, useState } from 'react';
import { ProductCard, ProductCardType } from '@/components/ui/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Trash2 } from 'lucide-react';

interface RecentlyViewedProps {
  currentProductId?: string;
}

export function RecentlyViewed({ currentProductId }: RecentlyViewedProps) {
  const [recentProducts, setRecentProducts] = useState<ProductCardType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('commerce-recently-viewed');
    const viewedIds: string[] = stored ? JSON.parse(stored) : [];

    const idsToFetch = currentProductId 
      ? viewedIds.filter(id => id !== currentProductId).slice(0, 4)
      : viewedIds.slice(0, 4);

    if (currentProductId) {
      const newViewed = [currentProductId, ...viewedIds.filter(id => id !== currentProductId)].slice(0, 10);
      localStorage.setItem('commerce-recently-viewed', JSON.stringify(newViewed));
    }

    const fetchRecent = async () => {
      try {
        if (idsToFetch.length === 0) {
          setIsLoading(false);
          return;
        }

        const { getProductsByIds } = await import('@/actions/product-queries');
        const products = await getProductsByIds(idsToFetch);
        const formatted = products.map((p: { price: number | string | { toNumber: () => number }; originalPrice?: number | string | { toNumber: () => number } | null; [key: string]: unknown }) => ({
          ...p,
          price: Number(p.price),
          originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined
        }));
        setRecentProducts(formatted as ProductCardType[]);
      } catch (err) {
        console.error('Failed to fetch recently viewed', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecent();
  }, [currentProductId]);

  const handleClearHistory = () => {
    localStorage.removeItem('commerce-recently-viewed');
    setRecentProducts([]);
  };

  if (isLoading || recentProducts.length === 0) return null;

  return (
    <div className="mt-24 border-t border-slate-200/80 pt-16 dark:border-slate-800/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
        <div className="flex-1">
          <SectionHeading 
            title="Recently Viewed" 
            subtitle="Pick up right where you left off with items you recently explored."
          />
        </div>
        <button
          onClick={handleClearHistory}
          className="inline-flex items-center gap-1.5 self-start sm:self-center mb-8 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
          title="Clear browsing history"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear History</span>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {recentProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}


