import { prisma } from '@/lib/prisma';
import HomePageClient from './HomePageClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CommerceCraft | The Future of Luxury E-Commerce',
  description: 'Discover next-generation e-commerce with CommerceCraft. Explore curated luxury collections, seamless checkout, and lightning-fast performance.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'CommerceCraft | The Future of Luxury E-Commerce',
    description: 'Discover next-generation e-commerce with CommerceCraft. Explore curated luxury collections, seamless checkout, and lightning-fast performance.',
    url: '/',
    siteName: 'CommerceCraft',
    type: 'website',
  },
};

export const revalidate = 0; // Ensure fresh banners are always fetched on the server

export default async function Home() {
  const now = new Date();
  
  const [banners, categories, trendingProducts, latestProducts, bestSellers] = await Promise.all([
    prisma.banner.findMany({
      where: {
        isActive: true,
        OR: [
          { startDate: null },
          { startDate: { lte: now } }
        ],
        AND: [
          { OR: [{ endDate: null }, { endDate: { gte: now } }] }
        ]
      },
      orderBy: { position: 'asc' }
    }),
    prisma.category.findMany({
      take: 3,
      orderBy: { products: { _count: 'desc' } }
    }),
    prisma.product.findMany({
      where: { isFeatured: true },
      take: 4,
      include: { category: true, reviews: true }
    }),
    prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      take: 4,
      include: { category: true, reviews: true }
    }),
    prisma.product.findMany({
      orderBy: { inventory: 'asc' }, // simple approximation for best sellers
      take: 4,
      include: { category: true, reviews: true }
    })
  ]);

  // Convert decimal to number for components
  const formatProducts = (products: { price: number | string | { toString(): string }; originalPrice?: number | string | { toString(): string } | null; [key: string]: unknown }[]) => products.map(p => ({
    ...p,
    price: Number(p.price),
    originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined
  }));

  return (
    <HomePageClient 
      banners={banners} 
      categories={categories}
      trendingProducts={formatProducts(trendingProducts)}
      latestProducts={formatProducts(latestProducts)}
      bestSellers={formatProducts(bestSellers)}
    />
  );
}
