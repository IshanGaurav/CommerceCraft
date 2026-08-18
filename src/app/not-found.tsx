import Link from 'next/link';
import { Search, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="relative">
        <h1 className="text-[12rem] font-bold text-gray-100 dark:text-gray-800/50 leading-none select-none">
          404
        </h1>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Search className="h-12 w-12 text-blue-600 dark:text-blue-500 mb-4" />
          <h2 className="text-3xl font-bold tracking-tight">Page not found</h2>
        </div>
      </div>
      
      <p className="text-gray-500 dark:text-gray-400 max-w-lg mt-6 mb-10 text-lg">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          href="/"
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition"
        >
          <Home className="w-5 h-5" />
          Back to Homepage
        </Link>
        <Link 
          href="/products"
          className="flex items-center justify-center gap-2 bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white px-8 py-3 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition group"
        >
          Browse Products
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
