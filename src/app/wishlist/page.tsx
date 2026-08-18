import { WishlistClient } from '@/components/wishlist/WishlistClient';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { RecentlyViewed } from '@/components/product/RecentlyViewed';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Wishlist | CommerceCraft',
  description: 'View and manage your saved luxury items on CommerceCraft.',
  alternates: {
    canonical: '/wishlist',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function WishlistPage() {
  return (
    <div className="container mx-auto px-4 py-16 mt-16 max-w-7xl">
      <Breadcrumb items={[{ label: 'Your Wishlist' }]} />
      <h1 className="text-3xl font-extrabold tracking-tight">Your Wishlist</h1>
      <p className="text-gray-500 mt-2">Manage your saved items and move them to your cart when you&apos;re ready.</p>
      
      <WishlistClient />

      <RecentlyViewed />
    </div>
  );
}
