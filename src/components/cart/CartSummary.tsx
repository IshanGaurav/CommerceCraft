'use client';

import { useState } from 'react';
import { useCartStore } from '@/hooks/use-cart';
import { validateCoupon } from '@/actions/cart-actions';
import { Tag, Loader2, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { EstimatedDelivery } from '@/components/ui/EstimatedDelivery';

export function CartSummary() {
  const getCartTotal = useCartStore(state => state.getCartTotal);
  const items = useCartStore(state => state.items);
  const { coupon, applyCoupon, removeCoupon } = useCartStore();
  
  const [inputCode, setInputCode] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const subtotal = getCartTotal();
  
  let discountAmount = 0;
  if (coupon) {
    if (coupon.type === 'PERCENTAGE') {
      discountAmount = (subtotal * coupon.value) / 100;
    } else if (coupon.type === 'FLAT') {
      discountAmount = Math.min(subtotal, coupon.value);
    }
  }
  
  const shipping = items.length > 0 ? 10 : 0; 
  const taxRate = 0.08;
  const taxAmount = Math.max(0, (subtotal - discountAmount) * taxRate);
  
  const total = Math.max(0, subtotal - discountAmount) + shipping + taxAmount;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    setIsValidating(true);
    try {
      const res = await validateCoupon(inputCode.trim());
      if (res.success && res.coupon) {
        applyCoupon(res.coupon);
        const discountText = res.coupon.type === 'PERCENTAGE' ? `${res.coupon.value}% off` : `$${res.coupon.value} off`;
        toast?.success?.(`Coupon applied: ${discountText}!`);
        setInputCode('');
      } else {
        toast?.error?.(res.error || 'Invalid coupon');
      }
    } catch {
      toast?.error?.('Error validating coupon');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800/80 sticky top-28">
      {/* Background glowing blob */}
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-extrabold tracking-tight">Order Summary</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-300 ring-1 ring-indigo-400/30">
            <Sparkles className="h-3 w-3 animate-spin" style={{ animationDuration: '6s' }} /> VIP Rate
          </span>
        </div>

        <div className="space-y-4 text-sm mb-6 font-medium">
          <div className="flex justify-between text-slate-300">
            <span>Subtotal</span>
            <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
          </div>
          
          {coupon && discountAmount > 0 && (
            <div className="flex justify-between items-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-emerald-400">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                <span>Promo ({coupon.type === 'PERCENTAGE' ? `${coupon.value}%` : `$${coupon.value}`})</span>
                <button onClick={removeCoupon} className="text-xs hover:underline text-rose-400 ml-1 font-bold">Remove</button>
              </div>
              <span className="font-bold">-${discountAmount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-slate-300">
            <span>Shipping (Priority Flat Rate)</span>
            <span className="font-bold text-white">${shipping.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between text-slate-300">
            <span>Estimated Tax (8%)</span>
            <span className="font-bold text-white">${taxAmount.toFixed(2)}</span>
          </div>
        </div>

        <hr className="border-white/10 mb-6" />

        <div className="flex justify-between items-baseline text-lg font-extrabold mb-8">
          <span>Total</span>
          <span className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-indigo-300">${total.toFixed(2)}</span>
        </div>

        {/* Coupon Form */}
        {!coupon && (
          <form onSubmit={handleApplyCoupon} className="mb-6 flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                placeholder="PROMO CODE"
                className="w-full pl-10 pr-3 h-11 text-xs font-bold tracking-wider uppercase bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-400 focus:outline-none backdrop-blur-sm transition-all"
              />
            </div>
            <button 
              type="submit" 
              disabled={!inputCode.trim() || isValidating}
              className="h-11 px-5 bg-white text-slate-950 text-xs font-extrabold tracking-wider uppercase rounded-xl hover:bg-indigo-50 active:scale-95 disabled:opacity-40 transition-all shadow-lg shadow-white/10"
            >
              {isValidating ? <Loader2 className="h-4 w-4 animate-spin text-indigo-600" /> : 'Apply'}
            </button>
          </form>
        )}

        <EstimatedDelivery className="mb-6" />

        <Link 
          href="/checkout" 
          className="group relative w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 via-violet-600 to-amber-500 bg-[length:200%_auto] text-white h-14 rounded-2xl font-extrabold text-base shadow-xl shadow-indigo-500/30 transition-all duration-300 hover:bg-[position:right_center] hover:scale-102 active:scale-98"
        >
          Proceed to Checkout
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>256-Bit SSL Encrypted Checkout</span>
        </div>
      </div>
    </div>
  );
}

