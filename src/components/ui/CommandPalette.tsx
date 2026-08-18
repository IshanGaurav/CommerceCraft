'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  Search,
  X,
  Home,
  ShoppingBag,
  Grid,
  Tag,
  Info,
  Heart,
  ShoppingCart,
  Package,
  Shield,
  Sun,
  Moon,
  HelpCircle,
  Copy,
  Check,
  ArrowRight,
  Command,
  Sparkles,
  Compass,
} from 'lucide-react';
import { getClientRoleAction } from '@/actions/rbac-actions';
import type { UserRole } from '@/lib/rbac';

interface CommandItem {
  id: string;
  label: string;
  category: 'Navigation' | 'Quick Actions' | 'Search Catalog';
  icon: React.ReactNode;
  shortcut?: string[];
  action: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [pendingChord, setPendingChord] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('GUEST');

  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getClientRoleAction().then((role) => setUserRole(role)).catch(() => setUserRole('GUEST'));
  }, []);

  // Close when navigating or resetting
  const closePalette = () => {
    setIsOpen(false);
    setQuery('');
    setSelectedIndex(0);
  };

  // Listen for custom event from Header search button
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setShowShortcuts(false);
    };
    window.addEventListener('open-command-palette', handleOpenEvent);
    return () => window.removeEventListener('open-command-palette', handleOpenEvent);
  }, []);

  // Global keyboard shortcut listeners
  useEffect(() => {
    let chordTimeout: NodeJS.Timeout | null = null;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger chord shortcuts if user is typing in an input, textarea, or contenteditable
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // 1. Toggle Command Palette (Ctrl+K or Cmd+K)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setShowShortcuts(false);
        return;
      }

      // 2. Escape key to close modal or shortcuts
      if (e.key === 'Escape') {
        if (showShortcuts) {
          setShowShortcuts(false);
          return;
        }
        if (isOpen) {
          closePalette();
          return;
        }
      }

      // 3. Question mark (?) to toggle shortcuts modal (only if not typing)
      if (e.key === '?' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
        setIsOpen(false);
        return;
      }

      // 4. Two-key chord navigation (e.g. g -> h for Home) when not typing
      if (!isTyping && !isOpen && !showShortcuts && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const key = e.key.toLowerCase();

        if (pendingChord === 'g') {
          e.preventDefault();
          if (chordTimeout) clearTimeout(chordTimeout);
          setPendingChord(null);

          switch (key) {
            case 'h':
              router.push('/');
              break;
            case 'p':
              router.push('/products');
              break;
            case 'c':
              router.push('/categories');
              break;
            case 'b':
              router.push('/cart');
              break;
            case 'w':
              router.push('/wishlist');
              break;
            case 'd':
              router.push('/deals');
              break;
            case 't':
              router.push('/track');
              break;
            case 'a':
              if (userRole === 'ADMIN') {
                router.push('/admin');
              } else {
                router.push('/access-denied');
              }
              break;
          }
          return;
        }

        if (key === 'g') {
          setPendingChord('g');
          if (chordTimeout) clearTimeout(chordTimeout);
          chordTimeout = setTimeout(() => setPendingChord(null), 1500);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (chordTimeout) clearTimeout(chordTimeout);
    };
  }, [isOpen, showShortcuts, pendingChord, router]);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Define command items
  const items: CommandItem[] = useMemo(() => {
    const baseItems: CommandItem[] = [
      {
        id: 'nav-home',
        label: 'Home Page',
        category: 'Navigation',
        icon: <Home className="h-4 w-4" />,
        shortcut: ['G', 'H'],
        action: () => {
          router.push('/');
          closePalette();
        },
      },
      {
        id: 'nav-products',
        label: 'All Products Catalog',
        category: 'Navigation',
        icon: <ShoppingBag className="h-4 w-4" />,
        shortcut: ['G', 'P'],
        action: () => {
          router.push('/products');
          closePalette();
        },
      },
      {
        id: 'nav-categories',
        label: 'Shop by Category',
        category: 'Navigation',
        icon: <Grid className="h-4 w-4" />,
        shortcut: ['G', 'C'],
        action: () => {
          router.push('/categories');
          closePalette();
        },
      },
      {
        id: 'nav-deals',
        label: 'Exclusive Luxury Deals',
        category: 'Navigation',
        icon: <Tag className="h-4 w-4" />,
        shortcut: ['G', 'D'],
        action: () => {
          router.push('/deals');
          closePalette();
        },
      },
      {
        id: 'nav-about',
        label: 'About CommerceCraft',
        category: 'Navigation',
        icon: <Info className="h-4 w-4" />,
        action: () => {
          router.push('/about');
          closePalette();
        },
      },
      {
        id: 'nav-track',
        label: 'Track Order Status',
        category: 'Navigation',
        icon: <Search className="h-4 w-4" />,
        shortcut: ['G', 'T'],
        action: () => {
          router.push('/track');
          closePalette();
        },
      },
      {
        id: 'nav-wishlist',
        label: 'My Wishlist',
        category: 'Navigation',
        icon: <Heart className="h-4 w-4" />,
        shortcut: ['G', 'W'],
        action: () => {
          router.push('/wishlist');
          closePalette();
        },
      },
      {
        id: 'nav-cart',
        label: 'Shopping Bag / Cart',
        category: 'Navigation',
        icon: <ShoppingCart className="h-4 w-4" />,
        shortcut: ['G', 'B'],
        action: () => {
          router.push('/cart');
          closePalette();
        },
      },
      {
        id: 'nav-orders',
        label: 'My Order History',
        category: 'Navigation',
        icon: <Package className="h-4 w-4" />,
        action: () => {
          router.push('/orders');
          closePalette();
        },
      },
      ...(userRole === 'ADMIN'
        ? [
            {
              id: 'nav-admin',
              label: 'Admin Executive Panel',
              category: 'Navigation' as const,
              icon: <Shield className="h-4 w-4 text-rose-500" />,
              shortcut: ['G', 'A'],
              action: () => {
                router.push('/admin');
                closePalette();
              },
            },
          ]
        : []),
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        category: 'Quick Actions',
        icon: theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-400" />,
        action: () => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
          closePalette();
        },
      },
      {
        id: 'act-shortcuts',
        label: 'View Keyboard Shortcuts',
        category: 'Quick Actions',
        icon: <HelpCircle className="h-4 w-4 text-violet-400" />,
        shortcut: ['?'],
        action: () => {
          setIsOpen(false);
          setShowShortcuts(true);
        },
      },
      {
        id: 'act-copy',
        label: copied ? 'Copied Link to Clipboard!' : 'Copy Current Page URL',
        category: 'Quick Actions',
        icon: copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-sky-400" />,
        action: () => {
          navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        },
      },
    ];

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const filtered = baseItems.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );

      // Add a dynamic search catalog option
      const searchOption: CommandItem = {
        id: 'search-catalog',
        label: `Search products for "${query.trim()}"`,
        category: 'Search Catalog',
        icon: <Sparkles className="h-4 w-4 text-amber-400" />,
        action: () => {
          router.push(`/products?q=${encodeURIComponent(query.trim())}`);
          closePalette();
        },
      };

      return [searchOption, ...filtered];
    }

    return baseItems;
  }, [query, router, theme, setTheme, copied, userRole]);

  // Keep selectedIndex valid when filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation within list
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (items.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (items.length || 1)) % (items.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[selectedIndex]) {
        items[selectedIndex].action();
      }
    }
  };

  return (
    <>
      {/* 1. Command Palette Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-20 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closePalette}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Header */}
            <div className="relative flex items-center border-b border-slate-100 dark:border-slate-800/80 px-5 py-4">
              <Search className="h-5 w-5 text-indigo-500 shrink-0 mr-3.5" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, page name, or search catalog..."
                className="w-full bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm font-semibold outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-2 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2 font-mono text-[10px] font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 shrink-0">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="overflow-y-auto p-3 space-y-4 flex-1">
              {items.length === 0 ? (
                <div className="py-14 text-center text-slate-400 dark:text-slate-500">
                  <Compass className="h-8 w-8 mx-auto mb-2 opacity-40 stroke-1" />
                  <p className="text-sm font-bold">No matching results found for &quot;{query}&quot;</p>
                  <p className="text-xs mt-1">Try searching for products, categories, or pages.</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {items.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all ${
                          isSelected
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`p-2 rounded-xl shrink-0 ${
                              isSelected
                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <span className="text-sm font-bold block truncate">{item.label}</span>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mt-0.5">
                              {item.category}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {item.shortcut && (
                            <div className="hidden sm:flex items-center gap-1">
                              {item.shortcut.map((key, i) => (
                                <kbd
                                  key={i}
                                  className="h-5 min-w-5 px-1.5 inline-flex items-center justify-center rounded border border-slate-200 bg-white font-mono text-[10px] font-black text-slate-500 shadow-2xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                                >
                                  {key}
                                </kbd>
                              ))}
                            </div>
                          )}
                          {isSelected && <ArrowRight className="h-4 w-4 text-indigo-500 ml-1" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/50 px-5 py-3 flex items-center justify-between text-[11px] font-bold text-slate-400 dark:text-slate-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px]">
                    ↑↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px]">
                    ↵
                  </kbd>{' '}
                  Select
                </span>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setShowShortcuts(true);
                }}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1 underline underline-offset-2"
              >
                <Command className="h-3 w-3" />
                Shortcuts Guide (?)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Keyboard Shortcuts Cheat Sheet Modal */}
      {showShortcuts && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowShortcuts(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl p-7 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400">
                  <Command className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Keyboard Shortcuts Guide
                  </h3>
                  <p className="text-xs font-semibold text-slate-400">
                    Navigate CommerceCraft at lightning speed
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowShortcuts(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-6 space-y-6 max-h-[60vh] overflow-y-auto pr-1">
              {/* General Shortcuts */}
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-3">
                  Global Controls
                </h4>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
                    <span>Open Command Palette</span>
                    <div className="flex gap-1">
                      <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs">
                        Ctrl / ⌘
                      </kbd>
                      <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs">
                        K
                      </kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
                    <span>Toggle Shortcuts Guide</span>
                    <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs">
                      ?
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
                    <span>Close Active Modal</span>
                    <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs">
                      ESC
                    </kbd>
                  </div>
                </div>
              </div>

              {/* Navigation Chords */}
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-3">
                  Quick Navigation Chords (Press sequentially)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { label: 'Go to Home', keys: ['G', 'H'] },
                    { label: 'Go to Products', keys: ['G', 'P'] },
                    { label: 'Go to Categories', keys: ['G', 'C'] },
                    { label: 'Go to Shopping Bag', keys: ['G', 'B'] },
                    { label: 'Go to Wishlist', keys: ['G', 'W'] },
                    { label: 'Go to Deals', keys: ['G', 'D'] },
                    { label: 'Track Order Status', keys: ['G', 'T'] },
                    ...(userRole === 'ADMIN' ? [{ label: 'Go to Admin Panel', keys: ['G', 'A'] }] : []),
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80 text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      <span>{item.label}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px] font-black text-slate-500 dark:text-slate-400">
                          {item.keys[0]}
                        </kbd>
                        <span className="text-slate-400 text-[10px]">+</span>
                        <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px] font-black text-slate-500 dark:text-slate-400">
                          {item.keys[1]}
                        </kbd>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <button
                onClick={() => setShowShortcuts(false)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-extrabold text-sm shadow-md shadow-indigo-500/20 hover:opacity-95 transition-all"
              >
                Got it, let&apos;s shop!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
