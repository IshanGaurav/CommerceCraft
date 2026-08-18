import Link from 'next/link';
import { ShieldAlert, ArrowLeft, Home, Package, Lock, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Access Denied (403) | CommerceCraft',
  description: 'You do not have administrative permissions to view this sector.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-6 transition-colors duration-300">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl border border-red-500/20 dark:border-red-500/30 shadow-2xl overflow-hidden p-8 sm:p-12 text-center relative">
        {/* Background glow effects */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-red-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/80 flex items-center justify-center text-red-600 dark:text-red-400 mb-6 shadow-xl shadow-red-500/10">
            <ShieldAlert className="w-10 h-10 sm:w-12 sm:h-12 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 text-xs font-extrabold uppercase tracking-widest border border-red-200 dark:border-red-800 mb-4">
            <Lock className="w-3.5 h-3.5" />
            Error 403: Restricted Access
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            Access Denied
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-md mx-auto mb-8 font-medium leading-relaxed">
            Your current account credentials hold <span className="font-bold text-slate-900 dark:text-white underline decoration-red-500">Customer</span> privileges. This administrative sector is strictly reserved for verified CommerceCraft executive staff.
          </p>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 text-left w-full mb-8 max-w-lg">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 dark:text-slate-400">
                <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">Need Executive Clearance?</span>
                If you believe this is an error or you were recently granted Administrator status, please sign out and sign back in, or contact the primary database administrator.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 w-full">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-indigo-500/25 hover:scale-105 active:scale-95"
            >
              <Home className="w-4 h-4" />
              Return to Storefront
            </Link>

            <Link
              href="/orders"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-extrabold text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-700"
            >
              <Package className="w-4 h-4" />
              My Orders & Account
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 w-full text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to previous browsing session
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
