import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Trash2, Power, Pencil, Image as ImageIcon } from 'lucide-react';
import { deleteBanner, toggleBannerStatus } from '@/actions/admin-banner-actions';
import { format, isPast, isFuture } from 'date-fns';
import Image from 'next/image';

export const metadata = {
  title: 'Manage Banners | Admin',
};

export const revalidate = 0;

export default async function AdminBannersPage() {
  const banners = await prisma.banner.findMany({
    orderBy: { position: 'asc' }
  });

  const getStatusDisplay = (banner: { isActive: boolean; startDate: Date | null; endDate: Date | null }) => {
    if (!banner.isActive) return { text: 'Disabled', color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300' };
    
    if (banner.startDate && isFuture(banner.startDate)) {
      return { text: 'Scheduled', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30' };
    }
    
    if (banner.endDate && isPast(banner.endDate)) {
      return { text: 'Expired', color: 'bg-red-100 text-red-700 dark:bg-red-900/30' };
    }
    
    return { text: 'Active', color: 'bg-green-100 text-green-700 dark:bg-green-900/30' };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Banners</h1>
          <p className="text-gray-500">Manage homepage carousel banners</p>
        </div>
        <Link 
          href="/admin/banners/new" 
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Create Banner
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-900 border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Image</th>
              <th className="px-6 py-4 font-medium text-gray-500">Title</th>
              <th className="px-6 py-4 font-medium text-gray-500">Schedule</th>
              <th className="px-6 py-4 font-medium text-gray-500">Pos</th>
              <th className="px-6 py-4 font-medium text-gray-500">Status</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {banners.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  No banners found. Create your first banner.
                </td>
              </tr>
            ) : (
              banners.map((banner) => {
                const status = getStatusDisplay(banner);
                return (
                  <tr key={banner.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-4">
                      <div className="h-16 w-32 relative rounded-md overflow-hidden bg-gray-100 dark:bg-gray-800 border">
                        {banner.imageUrl ? (
                          <Image src={banner.imageUrl} alt={banner.title} fill className="object-cover" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <ImageIcon className="h-6 w-6 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium">{banner.title}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {banner.startDate ? format(banner.startDate, 'MMM dd, yyyy') : 'Now'} - {banner.endDate ? format(banner.endDate, 'MMM dd, yyyy') : 'Forever'}
                    </td>
                    <td className="px-6 py-4 text-gray-500 font-mono">
                      {banner.position}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.text}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <form className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/banners/${banner.id}/edit`}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          formAction={async () => {
                            'use server';
                            await toggleBannerStatus(banner.id, !banner.isActive);
                          }}
                          title={banner.isActive ? 'Disable' : 'Enable'}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition"
                        >
                          <Power className="h-4 w-4" />
                        </button>
                        <button
                          formAction={async () => {
                            'use server';
                            await deleteBanner(banner.id);
                          }}
                          title="Delete"
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
