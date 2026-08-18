'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createCoupon } from '@/actions/admin-coupon-actions';
import { toast } from 'sonner';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewCouponPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const [code, setCode] = useState('');
  const [type, setType] = useState<'PERCENTAGE' | 'FLAT'>('PERCENTAGE');
  const [value, setValue] = useState('');
  const [maxUses, setMaxUses] = useState('');
  const [expiry, setExpiry] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!code || !value) {
      toast.error('Code and Value are required');
      setIsLoading(false);
      return;
    }

    const res = await createCoupon({
      code,
      discountType: type,
      discountValue: Number(value),
      maxUses: maxUses ? parseInt(maxUses) : undefined,
      expiryDate: expiry ? new Date(expiry) : undefined,
    });

    if (res.success) {
      toast.success('Coupon created successfully!');
      router.push('/admin/coupons');
    } else {
      toast.error(res.error || 'Failed to create coupon');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/coupons" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition">
          <ArrowLeft className="h-5 w-5 text-gray-500" />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Create Coupon</h1>
      </div>

      <div className="bg-white dark:bg-gray-900 border rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium mb-2">Coupon Code</label>
            <input 
              type="text" 
              required
              placeholder="e.g. SUMMER2024"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700 uppercase"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Discount Type</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value as 'PERCENTAGE' | 'FLAT')}
                className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FLAT">Flat Amount ($)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Discount Value {type === 'PERCENTAGE' ? '(%)' : '($)'}
              </label>
              <input 
                type="number" 
                required
                min="0"
                step={type === 'PERCENTAGE' ? "1" : "0.01"}
                max={type === 'PERCENTAGE' ? "100" : undefined}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Usage Limit (Optional)</label>
              <input 
                type="number" 
                min="1"
                placeholder="Unlimited"
                value={maxUses}
                onChange={(e) => setMaxUses(e.target.value)}
                className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Expiry Date (Optional)</label>
              <input 
                type="date"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit" 
              disabled={isLoading}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Coupon'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
