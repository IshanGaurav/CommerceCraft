'use client';

import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Flame } from 'lucide-react';

export interface StockIndicatorProps {
  inventory?: number;
  isCompact?: boolean;
  className?: string;
}

export function StockIndicator({ inventory = 10, isCompact = false, className = '' }: StockIndicatorProps) {
  if (inventory <= 0) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 border border-rose-200/60 shadow-xs dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60 ${className}`}
        role="status"
        aria-label="Out of stock"
      >
        <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
        <span>Out of Stock</span>
        {!isCompact && (
          <span className="hidden sm:inline font-normal text-rose-600 dark:text-rose-400">— Restocking soon</span>
        )}
      </div>
    );
  }

  if (inventory <= 5) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200/60 shadow-xs dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60 ${className}`}
        role="status"
        aria-label={`Low stock: only ${inventory} left`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
        </span>
        <Flame className="h-3.5 w-3.5 shrink-0 text-amber-500 animate-bounce" style={{ animationDuration: '2s' }} />
        <span>{isCompact ? `Only ${inventory} left!` : `Low Stock — Only ${inventory} left!`}</span>
        {!isCompact && (
          <span className="hidden md:inline font-normal text-amber-700 dark:text-amber-400">Order soon</span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200/60 shadow-xs dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60 ${className}`}
      role="status"
      aria-label="In stock"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
      <span>{isCompact ? 'In Stock' : `In Stock (${inventory} available)`}</span>
      {!isCompact && (
        <span className="hidden md:inline font-normal text-emerald-600 dark:text-emerald-400">— Ready to ship</span>
      )}
    </div>
  );
}
