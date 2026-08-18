import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { getDbUserId } from '@/lib/auth-user';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, ShoppingBag, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import Image from 'next/image';
import { EmptyState } from '@/components/ui/EmptyState';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = {
  title: 'Order History | CommerceCraft',
};

export default async function OrdersPage() {
  const userId = await getDbUserId();
  if (!userId) redirect('/sign-in');

  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      items: {
        include: { product: true }
      }
    }
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING': 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            Pending
          </span>
        );
      case 'PROCESSING': 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            Processing
          </span>
        );
      case 'SHIPPED': 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            Shipped
          </span>
        );
      case 'DELIVERED': 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Delivered
          </span>
        );
      case 'CANCELLED': 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            Cancelled
          </span>
        );
      default: 
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <SectionHeading 
          title="Order History" 
          subtitle="Track, manage, and review your past luxury acquisitions."
        />
        <Link 
          href="/track" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-4 py-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800/60 transition-all hover:scale-105 active:scale-95 shrink-0"
        >
          Track a Guest Order
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No Orders Yet"
          description="You haven't acquired any luxury pieces from our collection yet. Begin your exploration today."
          actionLabel="Start Shopping"
          actionHref="/products"
        />
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div className="bg-slate-50/70 dark:bg-slate-900/60 px-7 py-5 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-6 justify-between items-center">
                <div className="flex flex-wrap gap-8 items-center">
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mb-1">Order Placed</p>
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{format(new Date(order.createdAt), 'MMM d, yyyy')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mb-1">Total Amount</p>
                    <p className="font-extrabold text-sm text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-amber-500">${Number(order.total).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mb-1">Order Identifier</p>
                    <p className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-200/60 dark:bg-slate-800 px-2.5 py-1 rounded-lg">#{order.id.slice(-8).toUpperCase()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {getStatusBadge(order.status)}
                  <Link 
                    href={`/orders/${order.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors py-1.5 px-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                  >
                    View Details
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
                  </Link>
                </div>
              </div>
              
              <div className="p-7 flex gap-5 overflow-x-auto custom-scrollbar">
                {order.items.map((item) => (
                  <div key={item.id} className="flex-shrink-0 flex gap-4 w-72 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-3.5 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                    <div className="relative h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200/50 dark:border-slate-700/50">
                      {item.product.images[0] && (
                        <Image src={item.product.images[0]} alt={item.product.name} fill sizes="64px" className="object-cover" />
                      )}
                    </div>
                    <div className="flex flex-col justify-center min-w-0 flex-1">
                      <p className="text-sm font-extrabold truncate text-slate-900 dark:text-white">{item.product.name}</p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Qty: <span className="text-slate-700 dark:text-slate-300 font-bold">{item.quantity}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

