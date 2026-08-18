'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/hooks/use-cart';
import { AddressForm, AddressFormData } from '@/components/checkout/AddressForm';
import { PaymentSelector } from '@/components/checkout/PaymentSelector';
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary';
import { StripeCheckout } from '@/components/checkout/StripeCheckout';
import { createPendingOrder, createStripeIntent, createRazorpayOrder, completeOrderAndNotify } from '@/actions/checkout-actions';
import { toast } from 'sonner';
import { Loader2, ArrowRight } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useUser();
  const items = useCartStore(state => state.items);
  const coupon = useCartStore(state => state.coupon);
  const clearCart = useCartStore(state => state.clearCart);
  
  const [step, setStep] = useState<1 | 2>(1);
  const [addressData, setAddressData] = useState<AddressFormData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'razorpay'>('stripe');
  
  const [isLoading, setIsLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string>('');

  useEffect(() => {
    if (items.length === 0 && !isLoading && !orderId) {
      router.push('/cart');
    }
  }, [items.length, isLoading, orderId, router]);

  if (items.length === 0 && !isLoading && !orderId) {
    return null;
  }

  const handleAddressSubmit = async (data: AddressFormData) => {
    setAddressData(data);
    setIsLoading(true);

    const res = await createPendingOrder({
      items,
      address: data,
      couponCode: coupon?.code,
      email: data.email
    });

    if (!res.success || !res.orderId || !res.totalAmount) {
      toast?.error?.(res.error || 'Failed to create order');
      setIsLoading(false);
      return;
    }

    setOrderId(res.orderId);

    // Immediately complete the order and show Order Placed as requested
    const notifyRes = await completeOrderAndNotify(res.orderId, data.email);
    if (notifyRes.success) {
      clearCart();
      toast?.success?.('🎉 Order Placed Successfully!');
      router.push(`/checkout/success?order_id=${res.orderId}`);
    } else {
      toast?.error?.('Failed to complete order. Please try again.');
      setIsLoading(false);
    }
  };

  const initializeRazorpay = async (currentOrderId: string, amount: number, address: AddressFormData) => {
    const orderRes = await createRazorpayOrder(amount);
    
    if (!orderRes.success) {
      toast?.error?.(orderRes.error || 'Razorpay configuration error');
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_dummy',
      amount: Math.round(amount * 100),
      currency: 'INR',
      name: 'CommerceCraft',
      description: 'Order Payment',
      order_id: orderRes.orderId,
      handler: async function () {
        await handlePaymentSuccess(currentOrderId, address.email);
      },
      prefill: {
        name: address.fullName,
        email: address.email,
        contact: address.phone
      },
      theme: {
        color: '#4f46e5'
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handlePaymentSuccess = async (successfulOrderId: string, email: string) => {
    setIsLoading(true);
    const res = await completeOrderAndNotify(successfulOrderId, email);
    if (res.success) {
      router.push(`/checkout/success?order_id=${successfulOrderId}`);
    } else {
      toast?.error?.('Payment received but failed to finalize order. Contact support.');
      setIsLoading(false);
    }
  };

  const stepBadge = (num: number) => (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-xs font-black text-white shadow-md shadow-indigo-500/20 shrink-0">
      {num}
    </span>
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16 max-w-6xl">
      <Breadcrumb
        items={[
          { label: 'Shopping Bag', href: '/cart' },
          { label: 'Secure Checkout' },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight mb-10 text-slate-900 dark:text-white">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2 space-y-8">
          
          {step === 1 && (
            <>
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                  {stepBadge(1)}
                  Select Payment Method
                </h2>
                <PaymentSelector selected={paymentMethod} onSelect={setPaymentMethod} />
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                  {stepBadge(2)}
                  Shipping & Billing Address
                </h2>
                <AddressForm 
                  onSubmit={handleAddressSubmit} 
                  defaultEmail={user?.primaryEmailAddress?.emailAddress} 
                />
                
                <div className="mt-8 flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => document.getElementById('submit-address-btn')?.click()}
                    disabled={isLoading}
                    className="group bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500 bg-[length:200%_auto] text-white px-8 py-4 rounded-xl font-extrabold text-sm tracking-wide uppercase shadow-lg shadow-indigo-500/20 hover:bg-[position:right_center] transition-all duration-300 active:scale-95 flex items-center gap-2.5 disabled:opacity-50"
                  >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                      <>
                        Place Order Now
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {step === 2 && paymentMethod === 'stripe' && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                {stepBadge(3)}
                Complete Stripe Payment
              </h2>
              {clientSecret ? (
                <StripeCheckout 
                  clientSecret={clientSecret} 
                  onSuccess={() => handlePaymentSuccess(orderId!, addressData!.email)} 
                />
              ) : (
                <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-indigo-500" /></div>
              )}
            </div>
          )}

        </div>

        <div className="lg:col-span-1">
          <CheckoutSummary />
        </div>
      </div>
    </div>
  );
}

