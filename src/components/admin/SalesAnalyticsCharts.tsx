'use client';

import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, BarChart3, PieChart as PieIcon, Activity, Calendar } from 'lucide-react';

export interface DailyChartData {
  date: string;
  revenue: number;
  orders: number;
}

export interface CategoryChartData {
  name: string;
  value: number;
  color: string;
}

export interface StatusChartData {
  name: string;
  value: number;
  color: string;
}

export interface SalesAnalyticsChartsProps {
  dailyData: DailyChartData[];
  categoryData: CategoryChartData[];
  statusData: StatusChartData[];
}

export function SalesAnalyticsCharts({
  dailyData,
  categoryData,
  statusData,
}: SalesAnalyticsChartsProps) {
  const [activeTab, setActiveTab] = useState<'revenue' | 'category' | 'status'>('revenue');
  const [timeFilter, setTimeFilter] = useState<'7d' | '14d' | '30d'>('30d');

  // Filter dailyData based on timeFilter
  const filteredDaily = React.useMemo(() => {
    if (timeFilter === '7d') return dailyData.slice(-7);
    if (timeFilter === '14d') return dailyData.slice(-14);
    return dailyData;
  }, [dailyData, timeFilter]);

  const totalFilteredRevenue = filteredDaily.reduce((acc, d) => acc + d.revenue, 0);
  const totalFilteredOrders = filteredDaily.reduce((acc, d) => acc + d.orders, 0);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 sm:p-8 shadow-sm">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Sales & Order Analytics
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
              Comprehensive revenue breakdown and distribution metrics
            </p>
          </div>
        </div>

        {/* Tab Navigation & Time Filter */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
          <div className="flex items-center rounded-2xl bg-slate-100 dark:bg-slate-950/80 p-1 border border-slate-200/60 dark:border-slate-800/60">
            <button
              onClick={() => setActiveTab('revenue')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'revenue'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Revenue & Volume</span>
            </button>
            <button
              onClick={() => setActiveTab('category')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'category'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <PieIcon className="h-3.5 w-3.5" />
              <span>By Category</span>
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'status'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Fulfillment</span>
            </button>
          </div>

          {activeTab === 'revenue' && (
            <div className="flex items-center rounded-xl bg-slate-50 dark:bg-slate-800/50 p-1 border border-slate-200/50 dark:border-slate-700/50 text-[11px] font-extrabold">
              {(['7d', '14d', '30d'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeFilter(t)}
                  className={`px-2.5 py-1 rounded-lg uppercase transition-all ${
                    timeFilter === t
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tab 1: Revenue & Order Volume */}
      {activeTab === 'revenue' && (
        <div>
          {/* Quick Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/60">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Gross Revenue ({timeFilter.toUpperCase()})
              </p>
              <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                ${totalFilteredRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Order Volume
              </p>
              <p className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-0.5">
                {totalFilteredOrders} <span className="text-xs font-semibold text-slate-400">orders</span>
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200/50 dark:border-slate-800/50">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Avg Order Value (AOV)
              </p>
              <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                ${totalFilteredOrders > 0 ? (totalFilteredRevenue / totalFilteredOrders).toFixed(2) : '0.00'}
              </p>
            </div>
          </div>

          {filteredDaily.length === 0 ? (
            <div className="h-[340px] flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
              <BarChart3 className="h-10 w-10 mb-2 stroke-1 opacity-50" />
              <p className="font-bold text-sm">No sales activity in this period</p>
            </div>
          ) : (
            <div className="h-[340px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filteredDaily} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevTab" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }}
                    tickFormatter={(val) => `$${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}`}
                    dx={-10}
                  />
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.3} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      backdropFilter: 'blur(8px)',
                      color: '#fff',
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.25)',
                      fontSize: '12px',
                      fontWeight: 700,
                      padding: '10px 14px',
                    }}
                    labelStyle={{ color: '#94a3b8', marginBottom: '6px', fontSize: '10px', textTransform: 'uppercase' }}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(val: any, name: any) => [
                      name === 'revenue' ? `$${Number(val).toFixed(2)}` : `${val} orders`,
                      name === 'revenue' ? 'Gross Revenue' : 'Orders Count',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevTab)"
                    activeDot={{ r: 6, fill: '#4f46e5', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Category Distribution */}
      {activeTab === 'category' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
          <div className="h-[300px] w-full flex items-center justify-center">
            {categoryData.length === 0 ? (
              <p className="text-slate-400 font-bold text-sm">No category revenue data available</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, idx) => (
                      <Cell key={`cat-${idx}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '14px',
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 700,
                    }}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(val: any) => [`$${Number(val).toFixed(2)}`, 'Revenue']}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Revenue Breakdown by Category
            </h3>
            {categoryData.map((cat, idx) => {
              const totalCatRev = categoryData.reduce((sum, c) => sum + c.value, 0);
              const percentage = totalCatRev > 0 ? ((cat.value / totalCatRev) * 100).toFixed(1) : '0.0';

              return (
                <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800/60">
                  <div className="flex items-center gap-3">
                    <span className="h-3.5 w-3.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{cat.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900 dark:text-white">${cat.value.toFixed(2)}</span>
                    <span className="ml-2 text-xs font-semibold text-slate-400">({percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Order Status Breakdown */}
      {activeTab === 'status' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
          <div className="h-[300px] w-full flex items-center justify-center">
            {statusData.length === 0 ? (
              <p className="text-slate-400 font-bold text-sm">No order status data available</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, idx) => (
                      <Cell key={`stat-${idx}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '14px',
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 700,
                    }}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    formatter={(val: any) => [`${val} orders`, 'Volume']}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Fulfillment Pipeline
            </h3>
            {statusData.map((stat, idx) => {
              const totalStatOrders = statusData.reduce((sum, s) => sum + s.value, 0);
              const percentage = totalStatOrders > 0 ? ((stat.value / totalStatOrders) * 100).toFixed(1) : '0.0';

              return (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800/60">
                  <div className="flex items-center gap-3">
                    <span className="h-3.5 w-3.5 rounded-full shrink-0" style={{ backgroundColor: stat.color }} />
                    <span className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">{stat.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900 dark:text-white">{stat.value}</span>
                    <span className="ml-2 text-xs font-semibold text-slate-400">orders ({percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
