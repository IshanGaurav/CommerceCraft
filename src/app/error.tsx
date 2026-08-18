'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-full mb-6">
        <AlertCircle className="h-16 w-16 text-red-600 dark:text-red-500" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-4">Something went wrong!</h1>
      <p className="text-gray-500 dark:text-gray-400 max-w-lg mb-8 text-lg">
        We apologize for the inconvenience. Our technical team has been notified of the issue.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => reset()}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition"
        >
          Try again
        </button>
        <Link 
          href="/"
          className="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white px-8 py-3 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
