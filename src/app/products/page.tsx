import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import { FilterSidebar } from '@/components/products/FilterSidebar';
import { ProductListServer } from '@/components/products/ProductListServer';
import { ProductGridSkeleton } from '@/components/products/ProductGridSkeleton';
import { SortDropdown } from '@/components/products/SortDropdown';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { RecentlyViewed } from '@/components/product/RecentlyViewed';

import type { Metadata } from 'next';

export const dynamic = 'force-dynamic'; // Ensure this route dynamically evaluates searchParams

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const query = resolvedParams?.q;
  const category = resolvedParams?.category;

  let title = 'All Products | CommerceCraft';
  let description = 'Browse our complete catalog of luxury watches, designer footwear, audio equipment, and premium lifestyle accessories.';

  if (query) {
    title = `Search results for "${query}" | CommerceCraft`;
    description = `Discover luxury products matching "${query}" in our curated online store.`;
  } else if (category) {
    title = `${category.charAt(0).toUpperCase() + category.slice(1)} Products | CommerceCraft`;
  }

  return {
    title,
    description,
    alternates: {
      canonical: '/products',
    },
    openGraph: {
      title,
      description,
      url: '/products',
      siteName: 'CommerceCraft',
    },
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // Await search params for Next.js 15
  const resolvedParams = await searchParams;
  
  // Fetch categories for the sidebar (this is fast, minimal overhead)
  const categories = await prisma.category.findMany({
    select: { id: true, name: true, slug: true },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <Breadcrumb items={[{ label: 'All Products' }]} />
      
      {/* Header & Mobile Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">All Products</h1>
          <p className="text-gray-500 mt-1">
            {resolvedParams.q ? `Search results for "${resolvedParams.q}"` : 'Discover our complete collection'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <SortDropdown />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filter - Hidden on very small screens, could add a drawer toggle later */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-xl border sticky top-24">
            <FilterSidebar categories={categories} />
          </div>
        </aside>

        {/* Main Product Grid */}
        <main className="flex-1 min-w-0">
          <Suspense fallback={<ProductGridSkeleton />} key={JSON.stringify(resolvedParams)}>
            <ProductListServer searchParams={resolvedParams} />
          </Suspense>
        </main>
        
      </div>

      {/* Recently Viewed */}
      <RecentlyViewed />
    </div>
  );
}
