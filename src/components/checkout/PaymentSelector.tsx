'use client';

import { CreditCard, Wallet, ShieldCheck, Sparkles } from 'lucide-react';

interface PaymentSelectorProps {
  selected: 'stripe' | 'razorpay';
  onSelect: (method: 'stripe' | 'razorpay') => void;
}

export function PaymentSelector({ selected, onSelect }: PaymentSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <button
        type="button"
        onClick={() => onSelect('stripe')}
        className={`relative flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 text-left border overflow-hidden ${
          selected === 'stripe' 
            ? 'border-indigo-600 ring-2 ring-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30 shadow-md shadow-indigo-500/10' 
            : 'border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
        }`}
      >
        {selected === 'stripe' && (
          <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-bl-lg">
            Recommended
          </span>
        )}
        <div className={`p-3 rounded-xl shrink-0 transition-colors ${selected === 'stripe' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
          <CreditCard className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
            Credit / Debit Card
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Stripe Secure Encryption</div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            <span>Visa</span> • <span>Mastercard</span> • <span>Amex</span>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onSelect('razorpay')}
        className={`relative flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 text-left border overflow-hidden ${
          selected === 'razorpay' 
            ? 'border-indigo-600 ring-2 ring-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/30 shadow-md shadow-indigo-500/10' 
            : 'border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
        }`}
      >
        <div className={`p-3 rounded-xl shrink-0 transition-colors ${selected === 'razorpay' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
          <Wallet className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
            Razorpay Wallet / UPI
            <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">UPI, Google Pay, Netbanking</div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span>
          </div>
        </div>
      </button>
    </div>
  );
}

