import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Edit, Trash2, Package, Sparkles } from 'lucide-react';
import { deleteProduct } from '@/actions/product-actions';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SectionHeading 
          title="Catalog Products" 
          subtitle="Curate, edit, and monitor your luxury product inventory."
        />
        <Link 
          href="/admin/products/new" 
          className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500 bg-[length:200%_auto] text-white px-6 py-3 rounded-2xl font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-indigo-500/20 hover:bg-[position:right_center] transition-all duration-300 hover:scale-105 active:scale-95 shrink-0"
        >
          <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
          Add New Product
          <Sparkles className="h-3.5 w-3.5 opacity-80" />
        </Link>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No Products in Catalog"
          description="Your catalog is currently empty. Add your first luxury piece to begin showcasing your collection."
          actionLabel="Add First Product"
          actionHref="/admin/products/new"
        />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-sm text-left">
              <thead className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50/80 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-7 py-4">Product Details</th>
                  <th className="px-7 py-4">Category</th>
                  <th className="px-7 py-4">Unit Price</th>
                  <th className="px-7 py-4">Inventory Level</th>
                  <th className="px-7 py-4 text-right">Management</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium text-slate-700 dark:text-slate-300">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                    <td className="px-7 py-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200/50 dark:border-slate-700/50 shrink-0 shadow-2xs">
                          {product.images?.[0] ? (
                            <Image src={product.images[0]} alt={product.name} fill sizes="56px" className="object-cover group-hover:scale-110 transition-transform duration-300" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-slate-300 dark:text-slate-600">
                              <Package className="h-6 w-6" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-extrabold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-[260px] text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{product.name}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 max-w-[200px] sm:max-w-[260px] truncate font-normal mt-0.5">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-7 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                        {product.category?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-7 py-4 font-black text-slate-900 dark:text-white text-base">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-7 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${
                        product.inventory > 10 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                          : product.inventory > 0 
                            ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' 
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                      }`}>
                        {product.inventory <= 10 && product.inventory > 0 && <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />}
                        {product.inventory === 0 && <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />}
                        {product.inventory > 10 && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                        {product.inventory} in stock
                      </span>
                    </td>
                    <td className="px-7 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link 
                          href={`/admin/products/${product.id}/edit`}
                          className="p-2.5 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 rounded-xl transition-all hover:scale-110 active:scale-95 border border-transparent hover:border-indigo-200 dark:hover:border-indigo-800"
                          title="Edit Product"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <form action={async () => {
                          'use server';
                          await deleteProduct(product.id);
                        }} className="inline-block">
                          <button 
                            type="submit"
                            className="p-2.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition-all hover:scale-110 active:scale-95 border border-transparent hover:border-rose-200 dark:hover:border-rose-800"
                            title="Delete Product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

