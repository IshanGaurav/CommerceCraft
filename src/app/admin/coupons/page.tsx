import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Trash2, Power } from 'lucide-react';
import { deleteCoupon, toggleCouponStatus } from '@/actions/admin-coupon-actions';
import { format } from 'date-fns';

export const metadata = {
  title: 'Manage Coupons | Admin',
};

export const revalidate = 0;

export default async function AdminCouponsPage() {
  const coupons = await prisma.coupon.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Coupons</h1>
          <p className="text-gray-500">Manage store discounts and promo codes</p>
        </div>
        <Link 
          href="/admin/coupons/new" 
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Create Coupon
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-900 border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Code</th>
              <th className="px-6 py-4 font-medium text-gray-500">Discount</th>
              <th className="px-6 py-4 font-medium text-gray-500">Usage</th>
              <th className="px-6 py-4 font-medium text-gray-500">Expiry Date</th>
              <th className="px-6 py-4 font-medium text-gray-500">Status</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {coupons.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No coupons found. Create your first discount code.
                </td>
              </tr>
            ) : (
              coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-6 py-4 font-bold tracking-wider">{coupon.code}</td>
                  <td className="px-6 py-4 text-green-600 font-medium">
                    {coupon.discountType === 'PERCENTAGE' 
                      ? `${Number(coupon.discountValue)}% OFF` 
                      : `$${Number(coupon.discountValue)} OFF`}
                  </td>
                  <td className="px-6 py-4">
                    {coupon.usedCount} / {coupon.maxUses ? coupon.maxUses : '∞'}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {coupon.expiryDate ? format(coupon.expiryDate, 'MMM dd, yyyy') : 'No Expiry'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      coupon.isActive 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30' 
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30'
                    }`}>
                      {coupon.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <form className="flex items-center justify-end gap-2">
                      <button
                        formAction={async () => {
                          'use server';
                          await toggleCouponStatus(coupon.id, !coupon.isActive);
                        }}
                        title={coupon.isActive ? 'Disable' : 'Enable'}
                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition"
                      >
                        <Power className="h-4 w-4" />
                      </button>
                      <button
                        formAction={async () => {
                          'use server';
                          await deleteCoupon(coupon.id);
                        }}
                        title="Delete"
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
