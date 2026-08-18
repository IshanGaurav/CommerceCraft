import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { formatDistanceToNow, format } from 'date-fns';
import { ExternalLink, ShoppingBag, ShieldCheck } from 'lucide-react';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = {
  title: 'Manage Orders | Admin Dashboard',
};

export const revalidate = 0;

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      address: true,
      user: true,
      items: {
        include: { product: true }
      }
    }
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Delivered
          </span>
        );
      case 'SHIPPED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse" />
            Shipped
          </span>
        );
      case 'PROCESSING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            Processing
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SectionHeading 
          title="Order Management" 
          subtitle="Monitor and supervise client transactions across the platform."
        />
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 text-xs font-extrabold uppercase tracking-wider">
          <ShieldCheck className="h-4 w-4" />
          {orders.length} Total Records
        </div>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No Orders Found"
          description="There are currently no customer transactions in the system database."
        />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 dark:bg-slate-950/50 text-slate-400 dark:text-slate-500 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-7 py-4">Order ID</th>
                  <th className="px-7 py-4">Client Information</th>
                  <th className="px-7 py-4">Date Placed</th>
                  <th className="px-7 py-4">Items Qty</th>
                  <th className="px-7 py-4">Fulfillment Status</th>
                  <th className="px-7 py-4 text-right">Total Charged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-700 dark:text-slate-300">
                {orders.map((order) => {
                  const initials = order.user?.firstName && order.user?.lastName 
                    ? `${order.user.firstName[0]}${order.user.lastName[0]}`.toUpperCase()
                    : order.address.email ? order.address.email[0].toUpperCase() : 'U';

                  const itemCount = order.items.reduce((acc, i) => acc + i.quantity, 0);

                  return (
                    <tr key={order.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                      <td className="px-7 py-4">
                        <Link href={`/orders/${order.id}`} className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1.5 rounded-xl border border-indigo-200/50 dark:border-indigo-800/50">
                          #{order.id.slice(-8).toUpperCase()} 
                          <ExternalLink className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </td>
                      <td className="px-7 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[180px]">
                              {order.user?.firstName ? `${order.user.firstName} ${order.user.lastName || ''}` : 'Guest Customer'}
                            </p>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate max-w-[180px]">
                              {order.address.email || 'No email provided'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-7 py-4 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400 font-semibold">
                        <div>{format(new Date(order.createdAt), 'MMM d, yyyy')}</div>
                        <div className="text-[10px] text-slate-400">{formatDistanceToNow(new Date(order.createdAt), { addSuffix: true })}</div>
                      </td>
                      <td className="px-7 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-xs text-slate-700 dark:text-slate-300">
                          {itemCount} {itemCount === 1 ? 'item' : 'items'}
                        </span>
                      </td>
                      <td className="px-7 py-4">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="px-7 py-4 text-right font-black text-slate-900 dark:text-white text-base">
                        ${Number(order.total).toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
