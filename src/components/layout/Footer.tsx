'use client';

import Link from 'next/link';
import { Sparkles, Globe, Share2, MessageCircle, Mail, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/80 bg-slate-50/50 text-slate-600 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-400">
      {/* Newsletter Section */}
      <div className="border-b border-slate-200/60 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 py-16 text-white dark:border-slate-800/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-400/30">
                <Sparkles className="h-3.5 w-3.5" /> Special Offer
              </div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Subscribe & Get 10% Off
              </h3>
              <p className="mt-2 text-sm text-indigo-200/80">
                Join our exclusive insider list for early access to sales, new arrivals, and weekly curated deals.
              </p>
            </div>
            
            <div className="w-full max-w-md">
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="w-full rounded-full border border-indigo-700/50 bg-white/10 px-5 py-3 text-sm text-white placeholder-indigo-300/60 backdrop-blur-md transition-all focus:border-white focus:outline-none focus:ring-2 focus:ring-white/20"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-indigo-950 shadow-lg transition-all hover:bg-indigo-50 hover:scale-105 active:scale-95"
                >
                  Subscribe
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-amber-500 text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                CommerceCraft
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Your premium destination for state-of-the-art products. Crafted with precision, delivered with speed, and designed to elevate your lifestyle.
            </p>
            <div className="mt-6 flex items-center space-x-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition-all hover:scale-110 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-800 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400" aria-label="Globe">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition-all hover:scale-110 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-800 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400" aria-label="Share">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition-all hover:scale-110 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-800 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400" aria-label="Community">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition-all hover:scale-110 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-800 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400" aria-label="Contact">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase dark:text-white mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><Link href="/categories" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">All Categories</Link></li>
              <li><Link href="/deals" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Weekly Deals</Link></li>
              <li><Link href="/new" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">New Arrivals</Link></li>
              <li><Link href="/best-sellers" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Best Sellers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase dark:text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">FAQs & Help</Link></li>
              <li><Link href="/shipping" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Shipping Info</Link></li>
              <li><Link href="/returns" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Returns & Exchanges</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase dark:text-white mb-4">Legal & Privacy</h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Cookie Settings</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} CommerceCraft Inc. All rights reserved. Built with advanced modern web aesthetics.
          </p>
          <div className="flex space-x-6">
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer">Security</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer">Accessibility</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

