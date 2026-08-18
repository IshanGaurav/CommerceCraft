'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BannerCarousel } from "@/components/home/BannerCarousel";

interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  link: string | null;
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function HomePageClient({ 
  banners,
  categories,
  trendingProducts,
  latestProducts,
  bestSellers
}: { 
  banners: Banner[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  categories: any[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trendingProducts: any[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  latestProducts: any[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  bestSellers: any[]
}) {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      
      {/* Banner Carousel */}
      {banners && banners.length > 0 ? (
        <BannerCarousel banners={banners} />
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/15 dark:bg-indigo-600/15 blur-3xl" />
              <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-amber-500/15 dark:bg-amber-600/15 blur-3xl" />
            </div>

            <motion.div 
              className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300 mb-8 border border-indigo-200/60 dark:border-indigo-800/60 shadow-xs">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
                CommerceCraft v2.0 Next-Gen Aesthetics
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 max-w-5xl leading-tight">
                The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500">E-Commerce</span> Is Here
              </motion.h1>
              
              <motion.p variants={fadeIn} className="max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
                Experience seamless luxury shopping with next-generation performance, 
                dynamic glassmorphism design, and a curated selection of state-of-the-art products.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link 
                  href="/categories" 
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-8 text-base font-bold text-white shadow-xl shadow-indigo-500/25 transition-all duration-300 hover:scale-105 hover:shadow-indigo-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Start Shopping
                </Link>
                <Link 
                  href="/about" 
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-slate-900/80 px-8 text-base font-bold text-slate-800 dark:text-slate-200 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-slate-50 hover:scale-105 dark:hover:bg-slate-800"
                >
                  Explore Collections
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
            </motion.div>
          </section>
        </>
      )}

      {/* Featured Categories */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="Shop by Category" 
            subtitle="Explore our wide range of premium collections tailored to your lifestyle."
            actionText="View all categories"
            actionHref="/categories"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.slice(0, 3).map((category, idx) => (
              <motion.div
                key={category.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: idx * 0.15 } }
                }}
              >
                <Link href={`/categories/${category.id}`} className="group relative block h-96 w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl dark:border-slate-800/80 dark:bg-slate-900">
                  <Image 
                    src={category.imageUrl || "https://images.unsplash.com/photo-1555529733-0e670560f8e1"} 
                    alt={category.name} 
                    fill 
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                  <div className="absolute bottom-0 left-0 p-8 w-full transition-transform duration-500 group-hover:-translate-y-2">
                    <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      Collection
                    </span>
                    <h3 className="text-3xl font-extrabold text-white mb-2 drop-shadow-sm">{category.name}</h3>
                    <p className="text-slate-300 text-sm line-clamp-2 transition-opacity duration-300 opacity-90 group-hover:opacity-100">{category.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm font-bold text-amber-400 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
                      Explore Products <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-24 bg-slate-50/70 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="Trending Now" 
            subtitle="The high-demand products everyone is talking about right now."
            actionText="Shop all trending"
            actionHref="/deals"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {trendingProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-10 sm:p-16 text-white border border-slate-800/80 shadow-2xl">
            {/* Background glowing blob */}
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16 relative z-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <span className="mb-3 inline-block rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-indigo-300 ring-1 ring-indigo-400/30">
                The CommerceCraft Guarantee
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Why Shop With Us?</h2>
              <p className="mt-4 text-slate-300 text-base sm:text-lg">We provide an unmatched shopping experience combining cutting-edge technology, lightning-fast logistics, and bulletproof security.</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center relative z-10">
              <motion.div 
                className="flex flex-col items-center rounded-2xl bg-white/5 p-8 border border-white/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Free & Fast Shipping</h3>
                <p className="text-slate-300 text-sm leading-relaxed">Get your orders delivered with priority tracking in 2-3 business days on all items over $50.</p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center rounded-2xl bg-white/5 p-8 border border-white/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
                <p className="text-slate-300 text-sm leading-relaxed">100% secure payment processing with industry standard encryption and fraud protection.</p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center rounded-2xl bg-white/5 p-8 border border-white/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">24/7 VIP Support</h3>
                <p className="text-slate-300 text-sm leading-relaxed">Our dedicated concierge support team is available around the clock to assist your shopping journey.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest & Best Sellers Dual Section */}
      <section className="py-24 bg-slate-50/70 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Latest Products */}
            <div>
              <SectionHeading title="New Arrivals" actionText="View all" actionHref="/new" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {latestProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Best Sellers */}
            <div>
              <SectionHeading title="Best Sellers" actionText="View all" actionHref="/best-sellers" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {bestSellers.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Banner */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="rounded-3xl border border-slate-200/80 bg-gradient-to-r from-indigo-50/50 via-white to-amber-50/30 p-12 text-center shadow-sm dark:border-slate-800/80 dark:from-slate-900/50 dark:via-slate-900 dark:to-indigo-950/20"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              Trusted by 50,000+ Shoppers Worldwide
            </h3>
            <p className="max-w-xl mx-auto text-slate-500 dark:text-slate-400 text-sm sm:text-base mb-8">
              Join our community of design enthusiasts and tech professionals who trust CommerceCraft for top-tier quality and exceptional service.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-60 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-300 font-extrabold tracking-widest text-lg sm:text-xl text-slate-700 dark:text-slate-200">
              <span>TECHCRUNCH</span>
              <span>WIRED</span>
              <span>THE VERGE</span>
              <span>FORBES</span>
              <span>GQ LUXURY</span>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

