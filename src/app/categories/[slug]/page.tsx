import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ui/ProductCard';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { RecentlyViewed } from '@/components/product/RecentlyViewed';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const category = await prisma.category.findUnique({
    where: { slug: resolvedParams.slug },
  });

  if (!category) {
    return {
      title: 'Category Not Found | CommerceCraft',
    };
  }

  const title = `${category.name} Collection | CommerceCraft`;
  const description = category.description || `Shop luxury ${category.name.toLowerCase()} at CommerceCraft. Explore high-end designs and unmatched craftsmanship.`;
  const imageUrl = category.imageUrl || '/og-image.jpg';

  return {
    title,
    description,
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/categories/${category.slug}`,
      siteName: 'CommerceCraft',
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: category.name,
        },
      ],
      type: 'website',
    },
  };
}

export default async function CategoryDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  const category = await prisma.category.findUnique({
    where: { slug: resolvedParams.slug },
    include: {
      products: {
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!category) {
    notFound();
  }

  // To map Prisma product type to what ProductCard expects, we format slightly
  const products = category.products.map(p => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: category.name,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    image: p.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    rating: 5,
    reviews: 0
  }));

  return (
    <div className="container mx-auto px-4 py-16 mt-20">
      <Breadcrumb
        items={[
          { label: 'Categories', href: '/categories' },
          { label: category.name },
        ]}
      />
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">{category.name}</h1>
        {category.description && (
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
            {category.description}
          </p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed">
          <p className="text-gray-500">No products found in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Recently Viewed */}
      <RecentlyViewed />
    </div>
  );
}
