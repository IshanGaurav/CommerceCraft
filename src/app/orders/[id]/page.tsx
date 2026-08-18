import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { getDbUserId } from '@/lib/auth-user';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft, Printer, ShieldCheck, MapPin, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { StatusTimeline } from '@/components/orders/StatusTimeline';
import { CancelOrderButton } from '@/components/orders/CancelOrderButton';

export const metadata = {
  title: 'Order Details | CommerceCraft',
};

export default async function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const userId = await getDbUserId();

  if (!userId) redirect('/sign-in');

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      address: true,
      user: true,
      items: {
        include: { product: true }
      }
    }
  });

  if (!order || order.userId !== userId) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16 max-w-5xl">
      <div className="mb-8">
        <Link 
          href="/orders" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors bg-slate-100 dark:bg-slate-900/80 px-3.5 py-2 rounded-xl"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Order History
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Order <span className="font-mono text-indigo-600 dark:text-indigo-400">#{order.id.slice(-8).toUpperCase()}</span></h1>
            <span className="text-xs font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">ID: {order.id}</span>
          </div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1.5">Placed on {format(new Date(order.createdAt), 'MMMM d, yyyy @ h:mm a')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link 
            href={`/orders/${order.id}/invoice`}
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-2xs hover:scale-105 active:scale-95"
          >
            <Printer className="h-4 w-4 text-indigo-500" />
            Print Invoice
          </Link>
          <CancelOrderButton orderId={order.id} status={order.status} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-8 sm:p-10 mb-10 shadow-sm">
        <div className="flex items-center gap-2 mb-8">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Order Status & Fulfillment Timeline</h2>
        </div>
        <StatusTimeline status={order.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-indigo-500" />
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Acquired Pieces</h2>
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{order.items.reduce((acc, i) => acc + i.quantity, 0)} Items</span>
            </div>

            <div className="space-y-5 divide-y divide-slate-100 dark:divide-slate-800/60">
              {order.items.map(item => (
                <div key={item.id} className="flex gap-5 pt-5 first:pt-0 items-center">
                  <div className="relative h-20 w-20 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shrink-0 border border-slate-200/50 dark:border-slate-700/50 shadow-2xs">
                    {item.product.images[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill sizes="80px" className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.product.slug}`} className="font-extrabold text-base text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate block">
                      {item.product.name}
                    </Link>
                    <div className="flex items-center gap-3 mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span>Unit Price: ${Number(item.price).toFixed(2)}</span>
                      <span>•</span>
                      <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-bold text-slate-700 dark:text-slate-300">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <div className="font-black text-lg text-slate-900 dark:text-white pl-4">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-7 sm:p-8 shadow-xl border border-slate-800/80 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
            <h2 className="text-lg font-extrabold mb-6 text-white tracking-tight">Order Summary</h2>
            <div className="space-y-3.5 text-sm font-medium">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span className="font-bold text-white">${Number(order.total).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping & Handling</span>
                <span className="font-bold text-emerald-400">Included</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Estimated Tax</span>
                <span className="font-bold text-white">$0.00</span>
              </div>
              <div className="flex justify-between font-extrabold text-xl border-t border-white/10 pt-4 mt-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-indigo-300 items-baseline">
                <span className="text-white text-base">Total Charged</span>
                <span>${Number(order.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-7 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100 dark:border-slate-800">
              <MapPin className="h-4 w-4 text-amber-500" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">Shipping & Billing Destination</h2>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 space-y-1.5 font-medium">
              <p className="font-extrabold text-slate-900 dark:text-white text-base">
                {order.user?.firstName ? `${order.user.firstName} ${order.user.lastName || ''}` : 'Customer Address'}
              </p>
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold">{order.address.email || 'No email provided'}</p>
              <div className="pt-2 text-slate-700 dark:text-slate-300">
                <p>{order.address.street}</p>
                <p>{order.address.city}, {order.address.state} {order.address.postalCode}</p>
                <p>{order.address.country}</p>
              </div>
              <p className="pt-2 text-xs text-slate-500 font-mono">Tel: {order.address.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

