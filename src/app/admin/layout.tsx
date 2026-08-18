import Link from 'next/link';
import { Box, LayoutDashboard, ShoppingBag, Users, Tag, Image as ImageIcon, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';
import { isAdmin } from '@/lib/rbac';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authorized = await isAdmin();
  if (!authorized) {
    redirect('/access-denied');
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row pt-16">
      <aside className="w-full md:w-72 bg-white dark:bg-slate-900/90 md:min-h-[calc(100vh-4rem)] border-b md:border-b-0 md:border-r border-slate-200/80 dark:border-slate-800/80 p-6 flex flex-col justify-between shrink-0 backdrop-blur-xl">
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-3 py-2 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-amber-500/10 rounded-2xl border border-indigo-500/20">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/30">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Admin Portal</h2>
              <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">CommerceCraft v2.0</p>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <p className="px-3 text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Analytics & Operations</p>
            
            <Link 
              href="/admin" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <LayoutDashboard className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Overview
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>

            <Link 
              href="/admin/orders" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Orders & Fulfillment
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/60">
            <p className="px-3 text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Catalog & Marketing</p>

            <Link 
              href="/admin/products" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <Box className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Products
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>

            <Link 
              href="/admin/categories" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <Box className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Categories
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>

            <Link 
              href="/admin/banners" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <ImageIcon className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Banners & Carousels
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>

            <Link 
              href="/admin/coupons" 
              className="group flex items-center justify-between px-4 py-3 text-xs font-bold rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              <span className="flex items-center gap-3">
                <Tag className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                Discount Coupons
              </span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 mt-6 md:mt-0">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white relative overflow-hidden shadow-lg">
            <Sparkles className="h-5 w-5 text-amber-400 mb-2" />
            <p className="text-xs font-black uppercase tracking-wider">Store Security</p>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">All administrative actions are encrypted and logged.</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-auto">
        {children}
      </main>
    </div>
  );
}

