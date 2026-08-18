'use client';

import React, { useEffect, useState } from 'react';
import { ProductCard, ProductCardType } from '@/components/ui/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export interface CustomersAlsoBoughtProps {
  productIds: string[];
  title?: string;
  subtitle?: string;
  limit?: number;
  className?: string;
}

export function CustomersAlsoBought({
  productIds,
  title = 'Customers Also Bought',
  subtitle = 'Frequently purchased together by other VIP customers who explored these items.',
  limit = 4,
  className = '',
}: CustomersAlsoBoughtProps) {
  const [products, setProducts] = useState<ProductCardType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchAlsoBought = async () => {
      try {
        if (!productIds || productIds.length === 0) {
          if (isMounted) setIsLoading(false);
          return;
        }

        const { getCustomersAlsoBought: fetchQuery } = await import('@/actions/product-queries');
        const results = await fetchQuery(productIds, limit);
        if (isMounted) {
          setProducts(results as ProductCardType[]);
        }
      } catch (err) {
        console.error('Failed to fetch Customers Also Bought:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchAlsoBought();

    return () => {
      isMounted = false;
    };
  }, [JSON.stringify(productIds), limit]);

  if (isLoading || products.length === 0) return null;

  return (
    <div className={`mt-24 border-t border-slate-200/80 pt-16 dark:border-slate-800/80 ${className}`}>
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
