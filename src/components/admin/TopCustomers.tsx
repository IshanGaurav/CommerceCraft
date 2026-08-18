'use client';

import React from 'react';
import { Users, Crown, ShieldCheck, Star } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export interface TopCustomerItem {
  userId: string;
  name: string;
  email: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}

export interface TopCustomersProps {
  customers: TopCustomerItem[];
}

export function TopCustomers({ customers }: TopCustomersProps) {
  const getVipBadge = (totalSpent: number) => {
    if (totalSpent >= 1000) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-2 py-0.5 text-[10px] font-black text-white shadow-xs uppercase tracking-wider">
          <Crown className="h-2.5 w-2.5 text-amber-300" />
          Diamond VIP
        </span>
      );
    }
    if (totalSpent >= 500) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 dark:bg-slate-700 px-2 py-0.5 text-[10px] font-black text-slate-200 border border-slate-600 uppercase tracking-wider">
          <ShieldCheck className="h-2.5 w-2.5 text-sky-400" />
          Platinum VIP
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-black text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wider">
        <Star className="h-2.5 w-2.5 fill-amber-500 text-amber-500" />
        Gold Member
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-7 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Top VIP Customers
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Highest customer lifetime value (LTV) across store
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-[11px] font-extrabold border border-violet-500/20 uppercase tracking-wider">
          <Crown className="h-3 w-3" />
          VIP Tier
        </span>
      </div>

      {customers.length === 0 ? (
        <div className="p-12 text-center text-slate-400 dark:text-slate-500 font-semibold text-sm flex-1 flex items-center justify-center">
          No customer order history available yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800/60 flex-1">
          {customers.map((customer) => {
            const initials = customer.name !== 'Guest Client'
              ? customer.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2)
              : 'GC';

            const aov = customer.ordersCount > 0 ? (customer.totalSpent / customer.ordersCount).toFixed(2) : '0.00';

            return (
              <div
                key={customer.userId}
                className="p-5 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-500 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
                    {initials}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {customer.name}
                      </span>
                      {getVipBadge(customer.totalSpent)}
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                      {customer.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0 text-right">
                  <div>
                    <p className="text-xs font-black text-slate-900 dark:text-white">
                      ${customer.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                      {customer.ordersCount} {customer.ordersCount === 1 ? 'order' : 'orders'} · ${aov} AOV
                    </p>
                  </div>

                  <div className="hidden sm:block text-[10px] font-bold text-slate-400 dark:text-slate-500 text-right w-24">
                    <span>Last active</span>
                    <p className="text-slate-600 dark:text-slate-300">
                      {formatDistanceToNow(new Date(customer.lastOrderDate), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
