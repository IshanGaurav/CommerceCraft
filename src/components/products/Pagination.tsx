'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

interface PaginationProps {
  totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const currentPage = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    if (currentPage > 1) {
      const prevParams = new URLSearchParams(searchParams.toString());
      prevParams.set('page', (currentPage - 1).toString());
      router.prefetch(`${pathname}?${prevParams.toString()}`);
    }
    if (currentPage < totalPages) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.set('page', (currentPage + 1).toString());
      router.prefetch(`${pathname}?${nextParams.toString()}`);
    }
  }, [currentPage, totalPages, pathname, searchParams, router]);

  if (totalPages <= 1) return null;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => router.push(createPageURL(currentPage - 1))}
        disabled={currentPage <= 1}
        className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      
      <span className="text-sm font-medium px-4">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => router.push(createPageURL(currentPage + 1))}
        disabled={currentPage >= totalPages}
        className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
