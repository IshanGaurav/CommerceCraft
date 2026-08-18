import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  Award, 
  Cpu, 
  Database, 
  Lock, 
  Globe, 
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Users,
  TrendingUp,
  Layers
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | CommerceCraft',
  description: 'Learn about our mission to merge state-of-the-art modern e-commerce engineering with uncompromised luxury craftsmanship and reliability.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | CommerceCraft',
    description: 'Learn about our mission to merge state-of-the-art modern e-commerce engineering with uncompromised luxury craftsmanship and reliability.',
    url: '/about',
    siteName: 'CommerceCraft',
    type: 'website',
  },
};

export default function AboutPage() {
  const stats = [
    { label: 'Curated Luxury Brands', value: '100+', icon: Award },
    { label: 'Average Customer Rating', value: '4.9/5', icon: Sparkles },
    { label: 'Secure Orders Processed', value: '25,000+', icon: ShieldCheck },
    { label: 'Global Dispatch Centers', value: '12 Countries', icon: Globe },
  ];

  const pillars = [
    {
      title: 'Curated Luxury Heritage',
      description: 'We reject generic mass-market goods. Every product in our catalog—from Swiss chronographs to acoustic masterworks—is hand-selected for architectural beauty, premium materials, and peerless longevity.',
      icon: Award,
      color: 'from-amber-500/20 to-yellow-500/10 text-amber-500 dark:text-amber-400 border-amber-500/30'
    },
    {
      title: 'Zero-Latency Engineering',
      description: 'Built on Next.js 16 App Router, Turbopack, and PostgreSQL with Prisma ORM. Experience instantaneous page transitions, real-time stock synchronization, and seamless skeleton animations.',
      icon: Zap,
      color: 'from-indigo-500/20 to-blue-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/30'
    },
    {
      title: 'Military-Grade Security',
      description: 'Your privacy is non-negotiable. Powered by Clerk enterprise authentication, Stripe PCI-DSS Level 1 compliance, and Razorpay encryption for 100% guaranteed data and financial protection.',
      icon: Lock,
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/30'
    },
    {
      title: 'Human-Centric Design',
      description: 'We believe digital shopping should feel like visiting a flagship boutique. Our interface features glassmorphism, dynamic micro-interactions, dark mode elegance, and intuitive typography.',
      icon: HeartHandshake,
      color: 'from-purple-500/20 to-pink-500/10 text-purple-500 dark:text-purple-400 border-purple-500/30'
    },
  ];

  const techStack = [
    { name: 'Next.js 16', role: 'Full-Stack Framework', badge: 'App Router / Server Actions' },
    { name: 'TypeScript', role: 'Type Safety', badge: '100% Strict Mode' },
    { name: 'Tailwind CSS', role: 'Modern UI Design', badge: 'Glassmorphism & Dark Mode' },
    { name: 'PostgreSQL & Prisma', role: 'Relational Database', badge: 'ACID Compliant Transactions' },
    { name: 'Clerk Auth', role: 'Identity & Security', badge: 'OAuth & Webhook Sync' },
    { name: 'Stripe & Razorpay', role: 'Global Payments', badge: 'Multi-Currency Checkout' },
    { name: 'Zustand & Sonner', role: 'State & Feedback', badge: 'Persisted Cart Storage' },
    { name: 'Cloudinary', role: 'Asset CDN', badge: 'High-Res Media Delivery' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 pt-20 transition-colors duration-300">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white py-24 lg:py-32 mb-20 shadow-2xl border-b border-indigo-500/20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
            The CommerceCraft Vision
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
            Where Software Architecture Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-400">Luxury Craftsmanship</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            We built CommerceCraft to prove that high-end digital retail doesn’t have to compromise on speed, aesthetic precision, or software reliability.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-indigo-500/25 hover:scale-105 active:scale-95"
            >
              Explore Our Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/deals"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm uppercase tracking-wider backdrop-blur-md transition-all border border-white/20 hover:scale-105 active:scale-95"
            >
              View Autumn Deals
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900/80 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl dark:shadow-none hover:border-indigo-500/40 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Brand Story Section */}
        <div className="bg-white dark:bg-slate-900/60 rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-200/80 dark:border-slate-800 shadow-2xl dark:shadow-none mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs uppercase tracking-widest border border-indigo-200 dark:border-indigo-800">
                Our Story & Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                Redefining What a Modern E-Commerce Platform Can Be
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
                In an era dominated by slow, cookie-cutter templates and unverified dropshipping, CommerceCraft emerged from a simple observation: consumers deserve an online boutique that matches the elegance of the physical goods they purchase.
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                By uniting senior software architects with luxury product curators, we engineered an end-to-end ecosystem where database reliability meets visual poetry. Every line of TypeScript, every database index, and every typography token was crafted from first principles to ensure your experience is frictionless from browsing to doorstep delivery.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  100% Authenticity Guarantee
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  Instantaneous Cart Synchronization
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  Real-Time Order Tracking
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  PCI-DSS Level 1 Encryption
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 relative group">
                  <Image
                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000"
                    alt="Luxury Horology and Craftsmanship"
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-8">
                    <div className="text-white">
                      <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">Uncompromising Standards</div>
                      <div className="text-xl font-extrabold">Swiss Precision & Design</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs uppercase tracking-widest border border-indigo-200 dark:border-indigo-800 mb-4">
              Core Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              The Four Pillars of Our Architecture
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-base mt-3 font-medium">
              Every decision we make is evaluated against our fundamental commitments to quality and performance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="bg-white dark:bg-slate-900/80 p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl dark:shadow-none hover:shadow-2xl transition-all flex flex-col justify-between">
                  <div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 border ${pillar.color}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack Architecture Section */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl mb-20 border border-slate-800">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="max-w-3xl mb-12 relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-extrabold text-xs uppercase tracking-widest border border-indigo-500/30 mb-4">
              Modern Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Engineered with Enterprise-Grade Technologies
            </h2>
            <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
              We leverage the industry’s most respected modern web frameworks and databases to guarantee 99.99% uptime, type safety, and real-time responsiveness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
            {techStack.map((tech, idx) => (
              <div key={idx} className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-md transition-all group">
                <div className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-2">
                  {tech.role}
                </div>
                <div className="text-lg font-extrabold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                  {tech.name}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {tech.badge}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-indigo-900/10 via-purple-900/10 to-pink-900/10 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-pink-900/20 border border-indigo-500/20 rounded-3xl p-10 sm:p-16">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-xl mx-auto mb-8 font-medium">
            Explore our curated catalog of flagship electronics, horology, and minimalist footwear today.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-extrabold text-sm uppercase tracking-wider transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              Browse All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/orders"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
            >
              View My Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
