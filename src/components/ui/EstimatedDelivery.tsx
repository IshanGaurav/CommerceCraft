'use client';

import React, { useState, useEffect } from 'react';
import { addDays, format } from 'date-fns';
import { Truck, Zap, ShieldCheck, Clock } from 'lucide-react';

export interface EstimatedDeliveryProps {
  isCompact?: boolean;
  className?: string;
}

export function EstimatedDelivery({ isCompact = false, className = '' }: EstimatedDeliveryProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  // Safe fallback while SSR rendering to prevent hydration mismatch
  const currentDate = now || new Date();
  
  const standardStart = addDays(currentDate, 3);
  const standardEnd = addDays(currentDate, 5);
  const expressStart = addDays(currentDate, 1);
  const expressEnd = addDays(currentDate, 2);

  // Calculate hours remaining until 5 PM dispatch cutoff today (or tomorrow 5 PM if after 5 PM)
  const getDispatchCountdown = () => {
    if (!now) return '3 hrs 45 mins';
    const cutoff = new Date(now);
    cutoff.setHours(17, 0, 0, 0); // 5:00 PM today
    if (now > cutoff) {
      cutoff.setDate(cutoff.getDate() + 1);
    }
    const diffMs = cutoff.getTime() - now.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours} hrs ${minutes} mins`;
  };

  if (isCompact) {
    return (
      <div className={`flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 ${className}`}>
        <Truck className="h-4 w-4 shrink-0 text-indigo-500" />
        <span>
          Free Delivery by <strong className="text-slate-900 dark:text-white">{format(standardStart, 'MMM d')} — {format(standardEnd, 'MMM d')}</strong>
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800/80 dark:bg-slate-900/60 transition-all ${className}`}>
      <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-3 dark:border-slate-800/60">
        <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
          <Truck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span>Estimated Delivery Date</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
          <Clock className="h-3 w-3 animate-pulse text-indigo-500" />
          <span>Order in {getDispatchCountdown()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Standard Shipping */}
        <div className="flex items-start gap-3 rounded-xl bg-white p-3 shadow-2xs border border-slate-200/60 dark:bg-slate-800/50 dark:border-slate-700/60">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
            <Truck className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span>Standard Shipping</span>
              <span className="rounded bg-emerald-100 px-1.5 py-0.2 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">FREE</span>
            </div>
            <div className="mt-0.5 text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
              {format(standardStart, 'EEE, MMM d')} — {format(standardEnd, 'EEE, MMM d')}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              3 to 5 business days
            </div>
          </div>
        </div>

        {/* Express Air Shipping */}
        <div className="flex items-start gap-3 rounded-xl bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-amber-500/5 p-3 shadow-2xs border border-indigo-200/60 dark:border-indigo-800/40 dark:from-indigo-950/20 dark:to-purple-950/20">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-300">
            <Zap className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span>Express Priority Air</span>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">$15.00</span>
            </div>
            <div className="mt-0.5 text-xs font-extrabold text-amber-600 dark:text-amber-400">
              {format(expressStart, 'EEE, MMM d')} — {format(expressEnd, 'EEE, MMM d')}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              1 to 2 business days
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
        <span>Insured transit with signature verification on all orders</span>
      </div>
    </div>
  );
}
