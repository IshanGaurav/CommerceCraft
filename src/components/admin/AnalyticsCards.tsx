import { DollarSign, ShoppingBag, Package, Users, TrendingUp, ArrowUpRight } from 'lucide-react';

interface AnalyticsCardsProps {
  stats: {
    revenue: number;
    ordersCount: number;
    productsCount: number;
    usersCount: number;
  }
}

export function AnalyticsCards({ stats }: AnalyticsCardsProps) {
  const cards = [
    {
      title: 'Total Gross Revenue',
      value: `$${stats.revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      trend: '+18.4%',
      trendLabel: 'vs last month',
      icon: DollarSign,
      gradient: 'from-emerald-500/15 via-emerald-500/5 to-transparent dark:from-emerald-950/40 dark:via-emerald-900/10',
      iconBg: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30',
      trendColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/20',
    },
    {
      title: 'Total Acquired Orders',
      value: stats.ordersCount.toLocaleString(),
      trend: '+12.1%',
      trendLabel: 'vs last month',
      icon: ShoppingBag,
      gradient: 'from-indigo-500/15 via-indigo-500/5 to-transparent dark:from-indigo-950/40 dark:via-indigo-900/10',
      iconBg: 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30',
      trendColor: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500/20',
    },
    {
      title: 'Curated Catalog Items',
      value: stats.productsCount.toLocaleString(),
      trend: 'Active',
      trendLabel: 'in stock',
      icon: Package,
      gradient: 'from-purple-500/15 via-purple-500/5 to-transparent dark:from-purple-950/40 dark:via-purple-900/10',
      iconBg: 'bg-purple-600 text-white shadow-lg shadow-purple-600/30',
      trendColor: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 border-purple-500/20',
    },
    {
      title: 'Registered Clients',
      value: stats.usersCount.toLocaleString(),
      trend: '+24.5%',
      trendLabel: 'community growth',
      icon: Users,
      gradient: 'from-amber-500/15 via-amber-500/5 to-transparent dark:from-amber-950/40 dark:via-amber-900/10',
      iconBg: 'bg-amber-500 text-white shadow-lg shadow-amber-500/30',
      trendColor: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 border-amber-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div 
            key={index} 
            className={`group relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 bg-gradient-to-br ${card.gradient}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{card.title}</p>
                <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mt-1">{card.value}</h3>
              </div>
              <div className={`p-3.5 rounded-2xl transition-transform duration-300 group-hover:scale-110 shrink-0 ${card.iconBg}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold">
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-extrabold ${card.trendColor}`}>
                <TrendingUp className="h-3 w-3" />
                {card.trend}
              </span>
              <span className="text-slate-400 dark:text-slate-500 flex items-center gap-0.5">
                {card.trendLabel}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

