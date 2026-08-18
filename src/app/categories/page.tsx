import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop by Category | CommerceCraft',
  description: 'Explore our curated collections of luxury watches, footwear, audio equipment, and lifestyle goods.',
  alternates: {
    canonical: '/categories',
  },
  openGraph: {
    title: 'Shop by Category | CommerceCraft',
    description: 'Explore our curated collections of luxury watches, footwear, audio equipment, and lifestyle goods.',
    url: '/categories',
    siteName: 'CommerceCraft',
    type: 'website',
  },
};

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { products: true }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="container mx-auto px-4 py-16 mt-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Shop by Category</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Explore our wide range of premium collections handpicked just for you.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center text-gray-500 py-12 border rounded-lg bg-gray-50 dark:bg-gray-900">
          No categories found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={`/categories/${category.slug}`}
              className="group flex flex-col rounded-2xl overflow-hidden border bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="relative h-48 w-full bg-gray-100 dark:bg-gray-800">
                {category.imageUrl ? (
                  <Image 
                    src={category.imageUrl} 
                    alt={category.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">{category.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{category._count.products} products</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
