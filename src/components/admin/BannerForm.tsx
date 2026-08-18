'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBanner, updateBanner } from '@/actions/admin-banner-actions';
import { toast } from 'sonner';
import { Loader2, ArrowLeft, Upload, X } from 'lucide-react';
import Link from 'next/link';
import { CldUploadWidget } from 'next-cloudinary';
import Image from 'next/image';

interface BannerFormProps {
  initialData?: {
    id: string;
    title: string;
    imageUrl: string;
    link: string | null;
    position: number;
    startDate: Date | null;
    endDate: Date | null;
    isActive: boolean;
  };
}

export function BannerForm({ initialData }: BannerFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const [title, setTitle] = useState(initialData?.title || '');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '');
  const [link, setLink] = useState(initialData?.link || '');
  const [position, setPosition] = useState(initialData?.position?.toString() || '0');
  const [startDate, setStartDate] = useState(
    initialData?.startDate ? new Date(initialData.startDate).toISOString().slice(0, 16) : ''
  );
  const [endDate, setEndDate] = useState(
    initialData?.endDate ? new Date(initialData.endDate).toISOString().slice(0, 16) : ''
  );
  const [isActive, setIsActive] = useState(initialData ? initialData.isActive : true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!title || !imageUrl) {
      toast.error('Title and Image are required');
      setIsLoading(false);
      return;
    }

    const payload = {
      title,
      imageUrl,
      link,
      position: parseInt(position) || 0,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      isActive
    };

    let res;
    if (initialData) {
      res = await updateBanner(initialData.id, payload);
    } else {
      res = await createBanner(payload);
    }

    if (res.success) {
      toast.success(`Banner ${initialData ? 'updated' : 'created'} successfully!`);
      router.push('/admin/banners');
    } else {
      toast.error(res.error || `Failed to ${initialData ? 'update' : 'create'} banner`);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/banners" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition">
          <ArrowLeft className="h-5 w-5 text-gray-500" />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">{initialData ? 'Edit Banner' : 'Create Banner'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 border rounded-xl p-6 shadow-sm space-y-6">
        
        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Banner Image</label>
          {imageUrl ? (
            <div className="relative h-64 w-full rounded-xl overflow-hidden border">
              <Image src={imageUrl} alt="Banner Preview" fill className="object-cover" />
              <button 
                type="button"
                onClick={() => setImageUrl('')}
                className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <CldUploadWidget 
              uploadPreset="commerce_craft"
              onSuccess={(result: { info?: { secure_url?: string } | string }) => {
                if (typeof result.info === 'object' && result.info?.secure_url) {
                  setImageUrl(result.info.secure_url);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="w-full h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <Upload className="h-8 w-8 mb-2" />
                  <span>Upload Image</span>
                </button>
              )}
            </CldUploadWidget>
          )}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input 
              type="text" 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Link (Optional)</label>
            <input 
              type="text"
              placeholder="/categories/electronics"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Position</label>
            <input 
              type="number"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Start Date (Optional)</label>
            <input 
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">End Date (Optional)</label>
            <input 
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 rounded-md border focus:ring-2 focus:ring-blue-600 outline-none dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input 
            type="checkbox"
            id="isActive"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-600 h-4 w-4"
          />
          <label htmlFor="isActive" className="text-sm font-medium">Banner is Active</label>
        </div>

        <div className="pt-4 flex justify-end border-t border-gray-100 dark:border-gray-800">
          <button 
            type="submit" 
            disabled={isLoading || !imageUrl}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (initialData ? 'Update Banner' : 'Create Banner')}
          </button>
        </div>
      </form>
    </div>
  );
}
