'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/hooks/use-cart';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/Skeleton';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CustomersAlsoBought } from '@/components/product/CustomersAlsoBought';
import { RecentlyViewed } from '@/components/product/RecentlyViewed';

export default function CartPage() {
  const items = useCartStore(state => state.items);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16 max-w-6xl space-y-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-28 w-full rounded-2xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16 max-w-6xl">
      <Breadcrumb items={[{ label: 'Shopping Bag' }]} />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <SectionHeading 
          title="Your Shopping Bag" 
          subtitle={`You have ${items.reduce((acc, item) => acc + item.quantity, 0)} items in your cart`}
        />
        <Link 
          href="/categories" 
          className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Your shopping bag is empty"
          description="Looks like you haven't added anything to your bag yet. Discover our latest curated collections and luxury items today."
          actionText="Explore Products"
          actionHref="/categories"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800/80 pb-4 px-2 hidden sm:flex">
              <span>Product Details</span>
              <div className="flex items-center gap-12 mr-[4.5rem]">
                <span className="w-28 text-center">Quantity</span>
                <span className="w-20 text-right">Subtotal</span>
              </div>
            </div>

            <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {items.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <CartSummary />
          </div>
        </div>
      )}

      {/* Cross-sell & Recently Viewed */}
      {items.length > 0 && (
        <CustomersAlsoBought 
          productIds={items.map(i => i.id)} 
          title="Frequently Bought Together"
          subtitle="Complete your luxury order with these top-rated pairings."
        />
      )}
      <RecentlyViewed />
    </div>
  );
}

