'use client';

import { useState } from 'react';
import { trackGuestOrder } from '@/actions/order-actions';
import { Loader2, Search } from 'lucide-react';
import { StatusTimeline } from '@/components/orders/StatusTimeline';
import { format } from 'date-fns';
import Image from 'next/image';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [order, setOrder] = useState<{ id: string; createdAt: string | Date; status: string; total: any; items: { id: string; quantity: number; product: { name: string; images: string[] } }[] } | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !email) return;

    setIsLoading(true);
    setError('');
    setOrder(null);

    const res = await trackGuestOrder(orderId.trim(), email.trim());
    if (res.success && res.order) {
      setOrder(res.order);
    } else {
      setError(res.error || 'Failed to find order');
    }

    setIsLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-24 mt-16 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Track Your Order</h1>
        <p className="text-gray-500">Enter your order ID and email address to track your shipment.</p>
      </div>

      {!order ? (
        <form onSubmit={handleTrack} className="bg-white dark:bg-gray-900 p-8 rounded-2xl border shadow-sm space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium mb-2">Order ID</label>
            <input 
              type="text" 
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. cl123abc456..." 
              className="w-full h-12 px-4 border rounded-lg dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email used for the order" 
              className="w-full h-12 px-4 border rounded-lg dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none" 
            />
          </div>
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
              <>
                <Search className="h-5 w-5" />
                Track Order
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="bg-white dark:bg-gray-900 border rounded-2xl p-8 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold">Order #{order.id}</h2>
              <p className="text-gray-500 mt-1">Placed on {format(new Date(order.createdAt), 'MMMM d, yyyy')}</p>
            </div>
            <button 
              onClick={() => setOrder(null)}
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Track Another
            </button>
          </div>

          <StatusTimeline status={order.status} />

          <div className="mt-8 border-t pt-8">
            <h3 className="font-bold mb-4">Order Items</h3>
            <div className="space-y-4">
              {order.items.map((item: { id: string; quantity: number; product: { name: string; images: string[] } }) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="relative h-16 w-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    {item.product.images[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill sizes="64px" className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.product.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t flex justify-between font-bold text-lg">
              <span>Total Paid</span>
              <span>${Number(order.total).toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
