'use client';

import React from 'react';
import Link from 'next/link';
import { Package, AlertTriangle, XCircle, DollarSign, ArrowRight, Layers, Edit2 } from 'lucide-react';

export interface InventoryCategoryDist {
  name: string;
  count: number;
  totalInventory: number;
  percentage: number;
}

export interface CriticalProduct {
  id: string;
  name: string;
  slug: string;
  inventory: number;
  price: number;
  category: string;
}

export interface InventoryInsightsProps {
  totalUnits: number;
  totalValuation: number;
  outOfStockCount: number;
  lowStockCount: number;
  categoryDistribution: InventoryCategoryDist[];
  criticalProducts: CriticalProduct[];
}

export function InventoryInsights({
  totalUnits,
  totalValuation,
  outOfStockCount,
  lowStockCount,
  categoryDistribution,
  criticalProducts,
}: InventoryInsightsProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 sm:p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Inventory Insights & Stock Health
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Real-time stock valuation and replenishment alerts
            </p>
          </div>
        </div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors bg-indigo-50 dark:bg-indigo-950/40 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800/60 hover:scale-105 active:scale-95 shrink-0"
        >
          <span>Manage Stock</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Total Units */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Total Units in Stock</span>
            <Layers className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalUnits.toLocaleString()}</p>
        </div>

        {/* Total Valuation */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800/60">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Stock Valuation</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            ${totalValuation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        {/* Low Stock */}
        <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40">
          <div className="flex items-center justify-between text-amber-800 dark:text-amber-300 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Low Stock (≤10)</span>
            <AlertTriangle className="h-4 w-4 text-amber-500 animate-pulse" />
          </div>
          <p className="text-2xl font-black text-amber-700 dark:text-amber-400">{lowStockCount}</p>
        </div>

        {/* Out of Stock */}
        <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-800/40">
          <div className="flex items-center justify-between text-rose-800 dark:text-rose-300 mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Out of Stock</span>
            <XCircle className="h-4 w-4 text-rose-500" />
          </div>
          <p className="text-2xl font-black text-rose-700 dark:text-rose-400">{outOfStockCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 1 Col: Category Distribution */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Stock Distribution by Category
          </h3>
          <div className="space-y-3.5">
            {categoryDistribution.map((cat, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>{cat.name}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {cat.totalInventory} units ({cat.percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(5, cat.percentage))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 2 Cols: Critical Stock Alerts */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Critical Stock Alerts (Action Required)
            </h3>
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
              {criticalProducts.length} items flagged
            </span>
          </div>

          {criticalProducts.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/40 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
              All inventory levels are healthy! No replenishment required.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-950/40">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/70 dark:bg-slate-900 text-slate-400 dark:text-slate-500 uppercase font-extrabold border-b border-slate-200/60 dark:border-slate-800/60">
                  <tr>
                    <th className="px-4 py-3">Product Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Price</th>
                    <th className="px-4 py-3 text-center">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 font-semibold text-slate-700 dark:text-slate-300">
                  {criticalProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-white dark:hover:bg-slate-800/60 transition-colors">
                      <td className="px-4 py-3">
                        <Link href={`/product/${p.slug}`} className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
                          {p.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{p.category}</td>
                      <td className="px-4 py-3 text-right font-mono">${p.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-center">
                        {p.inventory === 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-0.5 font-extrabold text-rose-600 dark:text-rose-400 border border-rose-500/20 text-[10px]">
                            Out of Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 font-extrabold text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[10px]">
                            {p.inventory} left
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href={`/admin/products/${p.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                          title="Edit Inventory"
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Restock</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
