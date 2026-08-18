'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SignInButton, UserButton, useAuth } from '@clerk/nextjs';
import { ShoppingCart, Menu, Search, X, Heart, Sparkles, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useWishlistStore } from '@/hooks/use-wishlist';
import { useCartStore } from '@/hooks/use-cart';
import { getClientRoleAction } from '@/actions/rbac-actions';
import type { UserRole } from '@/lib/rbac';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('GUEST');
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

  const wishlistItems = useWishlistStore(state => state.items);
  const cartItemCount = useCartStore(state => state.getItemCount());

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isSignedIn) {
      getClientRoleAction().then((r) => setUserRole(r)).catch(() => setUserRole('GUEST'));
    } else {
      setUserRole('GUEST');
    }
  }, [isSignedIn]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-xs transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo and Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
            <Link href="/" className="group flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-amber-500 text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-slate-200 dark:to-indigo-400">
                CommerceCraft
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:gap-x-2">
            <Link
              href="/categories"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                pathname.startsWith('/categories') 
                  ? 'bg-indigo-50 text-indigo-600 shadow-xs dark:bg-indigo-950/50 dark:text-indigo-400' 
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400'
              }`}
            >
              Categories
            </Link>
            <Link
              href="/deals"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                pathname.startsWith('/deals') 
                  ? 'bg-indigo-50 text-indigo-600 shadow-xs dark:bg-indigo-950/50 dark:text-indigo-400' 
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400'
              }`}
            >
              Deals
            </Link>
            <Link
              href="/about"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                pathname.startsWith('/about') 
                  ? 'bg-indigo-50 text-indigo-600 shadow-xs dark:bg-indigo-950/50 dark:text-indigo-400' 
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400'
              }`}
            >
              About
            </Link>
            {isSignedIn && (
              <Link
                href="/orders"
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  pathname.startsWith('/orders') 
                    ? 'bg-indigo-50 text-indigo-600 shadow-xs dark:bg-indigo-950/50 dark:text-indigo-400' 
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400'
                }`}
              >
                My Orders
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
              className="flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-full border border-slate-200/80 bg-white/80 text-slate-500 shadow-xs backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-indigo-500/50 hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800 dark:hover:text-indigo-400 text-xs font-bold"
              aria-label="Open Command Palette (Ctrl+K)"
            >
              <Search className="h-4 w-4 text-indigo-500 shrink-0" />
              <span className="hidden md:inline font-semibold">Search...</span>
              <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-slate-200 bg-slate-100 px-1.5 font-mono text-[10px] font-extrabold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>
            
            <ThemeToggle />

            <Link 
              href="/wishlist" 
              className="group relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-600 shadow-xs backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-red-500/50 hover:bg-red-50/50 hover:text-red-500 dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-red-500/50 dark:hover:bg-red-950/30 dark:hover:text-red-400"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5 transition-transform group-hover:scale-110" />
              {isMounted && wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-rose-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse dark:ring-slate-950">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            
            <Link 
              href="/cart" 
              className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-600 shadow-xs backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-indigo-500/50 hover:bg-indigo-50/50 hover:text-indigo-600 dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-950/30 dark:hover:text-indigo-400"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
              {isMounted && cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse dark:ring-slate-950">
                  {cartItemCount}
                </span>
              )}
            </Link>

            <div className="hidden sm:flex items-center border-l pl-3 ml-1 border-slate-200 dark:border-slate-800">
              {!isSignedIn ? (
                <SignInButton mode="modal">
                  <button className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:scale-105 hover:shadow-indigo-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                    Log in
                  </button>
                </SignInButton>
              ) : (
                <div className="flex items-center gap-2.5">
                  {userRole === 'ADMIN' && (
                    <Link
                      href="/admin"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-amber-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-extrabold text-xs uppercase tracking-wider hover:bg-rose-500/20 transition-all shadow-sm hover:scale-105"
                    >
                      <Shield className="w-3.5 h-3.5 animate-pulse" />
                      <span className="hidden md:inline">Admin</span> Portal
                    </Link>
                  )}
                  <div className="rounded-full ring-2 ring-indigo-500/30 p-0.5 transition-transform hover:scale-105">
                    <UserButton appearance={{ elements: { avatarBox: "w-9 h-9 rounded-full" } }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl animate-in slide-in-from-top-4 duration-300 dark:border-slate-800/80 dark:bg-slate-950/95">
          <div className="space-y-1.5 px-4 pb-6 pt-3">
            <Link
              href="/categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
            >
              Categories
            </Link>
            <Link
              href="/deals"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
            >
              Deals
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
            >
              About
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
            >
              My Wishlist
            </Link>
            {isSignedIn && (
              <Link
                href="/orders"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                My Orders
              </Link>
            )}
            {userRole === 'ADMIN' && (
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-bold text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Shield className="h-5 w-5" />
                Admin Portal
              </Link>
            )}
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3 px-1">
              {!isSignedIn ? (
                <SignInButton mode="modal">
                  <button className="w-full inline-flex h-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:opacity-95">
                    Log in
                  </button>
                </SignInButton>
              ) : (
                <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-900">
                  <div className="flex items-center gap-3">
                    <UserButton />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">My Account</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

