'use client';

import { useCartStore } from '@/hooks/use-cart';
import { Sparkles, ShieldCheck, Tag } from 'lucide-react';

export function CheckoutSummary() {
  const getCartTotal = useCartStore(state => state.getCartTotal);
  const items = useCartStore(state => state.items);
  const { coupon } = useCartStore();
  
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

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800/80 sticky top-28">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-extrabold tracking-tight">In Your Bag</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-300 ring-1 ring-indigo-400/30">
            <Sparkles className="h-3 w-3 animate-spin" style={{ animationDuration: '6s' }} /> {items.reduce((acc, i) => acc + i.quantity, 0)} Items
          </span>
        </div>

        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2 divide-y divide-white/10 custom-scrollbar">
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center text-sm pt-3 first:pt-0">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-white/10 text-xs font-bold text-indigo-300 shrink-0">{item.quantity}x</span>
                <span className="truncate font-semibold text-slate-200">{item.name}</span>
              </div>
              <span className="font-extrabold text-white pl-4">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <hr className="border-white/10 mb-6" />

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

        <div className="flex justify-between items-baseline text-lg font-extrabold mb-6">
          <span>Total</span>
          <span className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-indigo-300">${total.toFixed(2)}</span>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Guaranteed Safe & Secure Checkout</span>
        </div>
      </div>
    </div>
  );
}

