import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { ExternalLink, ArrowRight, User } from 'lucide-react';

interface RecentOrdersTableProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  orders: { id: string; createdAt: Date; user: { firstName: string | null; lastName: string | null } | null; address: { email: string | null }; total: any; status: string }[];
}

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Delivered
          </span>
        );
      case 'SHIPPED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
            Shipped
          </span>
        );
      case 'PROCESSING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            Processing
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm overflow-hidden flex flex-col">
      <div className="p-7 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Recent Transactions</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Latest acquisitions across the store</p>
        </div>
        <Link 
          href="/admin/orders" 
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors bg-indigo-50 dark:bg-indigo-950/40 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800/60 hover:scale-105 active:scale-95"
        >
          View All Orders
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      
      {orders.length === 0 ? (
        <div className="p-12 text-center text-slate-400 dark:text-slate-500 font-semibold text-sm">No recent transactions recorded.</div>
      ) : (
        <div className="overflow-x-auto flex-1 custom-scrollbar">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/80 dark:bg-slate-950/50 text-slate-400 dark:text-slate-500 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-7 py-3.5">Order ID</th>
                <th className="px-7 py-3.5">Client Profile</th>
                <th className="px-7 py-3.5">Date</th>
                <th className="px-7 py-3.5">Fulfillment</th>
                <th className="px-7 py-3.5 text-right">Total Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-700 dark:text-slate-300">
              {orders.map((order) => {
                const initials = order.user?.firstName && order.user?.lastName 
                  ? `${order.user.firstName[0]}${order.user.lastName[0]}`.toUpperCase()
                  : order.address.email ? order.address.email[0].toUpperCase() : 'U';
                
                return (
                  <tr key={order.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                    <td className="px-7 py-4">
                      <Link href={`/orders/${order.id}`} className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-lg">
                        #{order.id.slice(-8).toUpperCase()} 
                        <ExternalLink className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </td>
                    <td className="px-7 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px]">
                            {order.user?.firstName ? `${order.user.firstName} ${order.user.lastName || ''}` : 'Guest Client'}
                          </p>
                          <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate max-w-[160px]">
                            {order.address.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-7 py-4 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400 font-semibold">
                      {formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}
                    </td>
                    <td className="px-7 py-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-7 py-4 text-right font-black text-slate-900 dark:text-white">
                      ${Number(order.total).toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

