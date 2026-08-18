'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, TrendingUp, ExternalLink, Package } from 'lucide-react';

export interface BestSellerItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  category: string;
  unitsSold: number;
  totalRevenue: number;
  inventory: number;
}

export interface BestSellingProductsProps {
  products: BestSellerItem[];
}

export function BestSellingProducts({ products }: BestSellingProductsProps) {
  const getRankBadge = (index: number) => {
    switch (index) {
      case 0: // Gold
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 font-black text-slate-950 shadow-md shadow-amber-500/25 text-xs shrink-0">
            #1
          </div>
        );
      case 1: // Silver
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-tr from-slate-400 via-slate-200 to-slate-400 font-black text-slate-900 shadow-md shadow-slate-400/25 text-xs shrink-0">
            #2
          </div>
        );
      case 2: // Bronze
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-700 via-amber-600 to-amber-500 font-black text-white shadow-md shadow-amber-700/25 text-xs shrink-0">
            #3
          </div>
        );
      default:
        return (
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 font-black text-slate-500 dark:text-slate-400 text-xs shrink-0 border border-slate-200 dark:border-slate-700">
            #{index + 1}
          </div>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-7 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Best Selling Products
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Top performing inventory ranked by sales velocity
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-extrabold border border-indigo-500/20 uppercase tracking-wider">
          <TrendingUp className="h-3 w-3" />
          Top 5
        </span>
      </div>

      {products.length === 0 ? (
        <div className="p-12 text-center text-slate-400 dark:text-slate-500 font-semibold text-sm flex-1 flex items-center justify-center">
          No sales data available yet to rank products.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800/60 flex-1">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className="p-5 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {getRankBadge(idx)}

                <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200/60 dark:border-slate-700/60">
                  <Image
                    src={product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'}
                    alt={product.name}
                    fill
                    sizes="48px"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="min-w-0">
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-xs font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 truncate block group/link"
                  >
                    <span>{product.name}</span>
                    <ExternalLink className="inline h-2.5 w-2.5 ml-1 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </Link>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5">{product.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 shrink-0 text-right">
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white">
                    ${product.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {product.unitsSold} {product.unitsSold === 1 ? 'unit' : 'units'} sold
                  </p>
                </div>

                <div className="hidden sm:block">
                  {product.inventory === 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-extrabold text-rose-600 dark:text-rose-400 border border-rose-500/20">
                      Out of stock
                    </span>
                  ) : product.inventory <= 10 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-extrabold text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      {product.inventory} left
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <Package className="h-2.5 w-2.5" />
                      In stock
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
