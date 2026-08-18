import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductActions } from '@/components/product/ProductActions';
import { ShareButton } from '@/components/product/ShareButton';
import { RecentlyViewed } from '@/components/product/RecentlyViewed';
import { ReviewsSection } from '@/components/reviews/ReviewsSection';
import { Star } from 'lucide-react';
import Link from 'next/link';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CustomersAlsoBought } from '@/components/product/CustomersAlsoBought';
import { ProductCard } from '@/components/ui/ProductCard';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await prisma.product.findUnique({
    where: { slug: resolvedParams.slug },
    include: { category: true },
  });

  if (!product) {
    return {
      title: 'Product Not Found | CommerceCraft',
      description: 'The requested product could not be found.',
    };
  }

  const title = `${product.name} | CommerceCraft`;
  const description = product.description.slice(0, 160);
  const imageUrl = product.images[0] || '/og-image.jpg';

  return {
    title,
    description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/product/${product.slug}`,
      siteName: 'CommerceCraft',
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { userId } = await auth();

  const product = await prisma.product.findUnique({
    where: { slug: resolvedParams.slug },
    include: {
      category: true,
      reviews: {
        include: { user: true, likes: true },
        orderBy: { createdAt: 'desc' },
      }
    }
  });

  if (!product) {
    notFound();
  }

  // Fetch Related Products (same category, exclude current)
  const relatedRaw = await prisma.product.findMany({
    where: { 
      categoryId: product.categoryId,
      id: { not: product.id }
    },
    include: { category: true },
    take: 4
  });

  const relatedProducts = relatedRaw.map(p => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category.name,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
    image: p.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    rating: 5,
    reviews: 0
  }));

  const avgRating = product.reviews.length > 0 
    ? product.reviews.reduce((acc, rev) => acc + rev.rating, 0) / product.reviews.length 
    : 0;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    offers: {
      '@type': 'Offer',
      url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/product/${product.slug}`,
      priceCurrency: 'USD',
      price: product.price.toString(),
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.inventory > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    ...(product.reviews.length > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: avgRating.toFixed(1),
        reviewCount: product.reviews.length,
      },
    }),
  };

  return (
    <div className="container mx-auto px-4 py-12 mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Breadcrumbs */}
      <Breadcrumb
        items={[
          { label: product.category.name, href: `/categories/${product.category.slug}` },
          { label: product.name },
        ]}
      />

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Gallery */}
        <div className="w-full">
          <ProductGallery images={product.images.length ? product.images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80']} name={product.name} />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-6 flex justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{avgRating > 0 ? avgRating.toFixed(1) : 'New'}</span>
                  <span className="text-gray-500 text-sm">({product.reviews.length} reviews)</span>
                </div>
                <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
                <ShareButton />
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-end gap-3">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              ${Number(product.price).toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-500 line-through mb-1">
                ${Number(product.originalPrice).toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 whitespace-pre-wrap">
            {product.description}
          </p>

          <hr className="border-gray-200 dark:border-gray-800 mb-8" />

          {/* Interactive Actions (Client Component) */}
          <ProductActions product={{
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: Number(product.price),
            image: product.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
            inventory: product.inventory
          }} />

        </div>
      </div>

      {/* Reviews Section */}
      <ReviewsSection 
        productId={product.id} 
        currentUserId={userId} 
        reviews={product.reviews} 
      />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-24 border-t pt-16">
          <h2 className="text-2xl font-bold mb-8 tracking-tight">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Customers Also Bought */}
      <CustomersAlsoBought productIds={[product.id]} />

      {/* Recently Viewed */}
      <RecentlyViewed currentProductId={product.id} />

    </div>
  );
}
