import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState } from '@/components/ui/EmptyState';
import { Sparkles, Tag, Clock, ShieldCheck, Flame, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Exclusive Luxury Deals | CommerceCraft',
  description: 'Limited-time autumn offers on flagship audio, Swiss timepieces, designer footwear, and smart home innovations.',
  alternates: {
    canonical: '/deals',
  },
  openGraph: {
    title: 'Exclusive Luxury Deals | CommerceCraft',
    description: 'Limited-time autumn offers on flagship audio, Swiss timepieces, designer footwear, and smart home innovations.',
    url: '/deals',
    siteName: 'CommerceCraft',
    type: 'website',
  },
};

export const revalidate = 60; // Revalidate deals every minute

export default async function DealsPage() {
  const deals = await prisma.product.findMany({
    where: {
      originalPrice: {
        not: null
      }
    },
    include: {
      reviews: {
        select: { rating: true }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  // Calculate average ratings for cards
  const formattedDeals = deals.map(prod => ({
    id: prod.id,
    slug: prod.slug,
    name: prod.name,
    price: Number(prod.price),
    originalPrice: prod.originalPrice ? Number(prod.originalPrice) : undefined,
    image: prod.images[0] || '',
    images: prod.images,
    rating: prod.reviews.length > 0 
      ? prod.reviews.reduce((acc, r) => acc + r.rating, 0) / prod.reviews.length 
      : 4.8, // Fallback high rating for luxury feel
    reviews: prod.reviews.length,
    badge: 'LIMITED DEAL'
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 pt-20 transition-colors duration-300">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 text-white py-20 lg:py-28 mb-16 shadow-2xl border-b border-indigo-500/20">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              VIP Autumn Savings Event
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-tight">
              Exclusive Luxury <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">Deals & Offers</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-medium mb-8 leading-relaxed">
              Discover time-limited price reductions across our curated collection of flagship acoustic engineering, Swiss timepieces, minimalist footwear, and smart home aesthetics.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-slate-300">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-sm">
                <Tag className="w-4 h-4 text-indigo-400" />
                Up to 25% Off Regular Retail
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-sm">
                <Clock className="w-4 h-4 text-amber-400" />
                Offers Expire Sunday Midnight
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Full Manufacturer Warranty Included
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deals Grid Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-amber-500" />
              Featured Promotional Catalog
            </h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
              Showing {formattedDeals.length} active luxury promotional items available for immediate dispatch
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 px-4 py-2.5 rounded-xl border border-indigo-100 dark:border-indigo-900/40 shadow-2xs group"
          >
            Explore Full Catalog
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {formattedDeals.length === 0 ? (
          <EmptyState
            title="No Active Deals Found"
            description="Our promotional event has just concluded. Please check back soon or browse our flagship catalog for everyday luxury pricing."
            actionText="Browse All Products"
            actionHref="/products"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {formattedDeals.map((prod) => (
              <div key={prod.id} className="transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <ProductCard product={prod} />
              </div>
            ))}
          </div>
        )}

        {/* Promo Coupon Notice Box */}
        <div className="mt-20 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-yellow-500/10 dark:from-amber-500/5 dark:via-orange-500/5 dark:to-yellow-500/5 border border-amber-500/30 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-2xl mx-auto relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-widest mb-4 shadow-md">
              Extra VIP Discount
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
              Have an Exclusive Voucher Code?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
              Enter promotional code <span className="font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-2 py-1 rounded border border-amber-300 dark:border-amber-800">LUXURY20</span> during checkout to receive an additional <strong className="text-slate-900 dark:text-white">20% off</strong> your entire order, stackable with promotional pricing!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-extrabold text-sm uppercase tracking-wider transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              Start Shopping Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
