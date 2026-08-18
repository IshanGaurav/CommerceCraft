import Link from 'next/link';
import { AlertTriangle, ChevronRight, Package, AlertCircle } from 'lucide-react';
import Image from 'next/image';

interface LowStockAlertsProps {
  products: { id: string; name: string; images: string[]; inventory: number; slug: string }[];
}

export function LowStockAlerts({ products }: LowStockAlertsProps) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-950/80 rounded-3xl shadow-sm overflow-hidden h-full flex flex-col relative bg-gradient-to-br from-rose-50/20 via-transparent to-transparent dark:from-rose-950/20">
      <div className="p-7 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/40">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">Inventory Warnings</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">Items requiring immediate restocking</p>
          </div>
        </div>
        {products.length > 0 && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <AlertCircle className="h-3 w-3" />
            {products.length} Critical
          </span>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto min-h-[340px] max-h-[400px] custom-scrollbar">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-slate-500 text-sm p-12 text-center">
            <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center mb-3">
              <Package className="h-6 w-6" />
            </div>
            <p className="font-bold text-slate-700 dark:text-slate-300">Inventory Optimal</p>
            <p className="text-xs mt-1 max-w-[200px]">All curated pieces are currently well stocked above threshold.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/60 p-3">
            {products.map((product) => (
              <Link 
                key={product.id} 
                href={`/admin/products/${product.id}/edit`}
                className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-rose-50/50 dark:hover:bg-rose-950/30 transition-all group border border-transparent hover:border-rose-200/60 dark:hover:border-rose-900/40"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative h-12 w-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-200/50 dark:border-slate-700/50 shadow-2xs">
                    <Image src={product.images[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'} alt={product.name} fill sizes="48px" className="object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-sm text-slate-900 dark:text-white truncate max-w-[150px] sm:max-w-[180px] group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100/80 dark:bg-rose-950/80 px-2 py-0.5 rounded-md border border-rose-200/50 dark:border-rose-800/50">
                        Only {product.inventory} left
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 group-hover:bg-rose-500 group-hover:text-white text-slate-400 transition-all shadow-2xs">
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

