'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCartStore } from '@/hooks/use-cart';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');
  const clearCart = useCartStore(state => state.clearCart);

  useEffect(() => {
    // Empty the cart on successful checkout
    clearCart();
  }, [clearCart]);

  return (
    <div className="flex flex-col items-center text-center max-w-lg mx-auto">
      <CheckCircle2 className="h-20 w-20 text-green-500 mb-6 animate-bounce" />
      <h1 className="text-3xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">🎉 Order Placed Successfully!</h1>
      <p className="text-gray-500 mb-8">
        Thank you for your order! We&apos;ve sent your confirmation details and invoice directly to your email address.
      </p>
      
      {orderId && (
        <div className="bg-gray-50 dark:bg-gray-900 border rounded-lg p-4 mb-8 w-full">
          <p className="text-sm text-gray-500 mb-1">Order Reference ID</p>
          <p className="font-mono font-medium text-gray-900 dark:text-gray-100">{orderId}</p>
        </div>
      )}

      <div className="flex gap-4">
        <Link 
          href="/products" 
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-24 mt-16 min-h-[60vh] flex items-center justify-center">
      <Suspense fallback={<div className="h-20 w-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
