'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  // Construct JSON-LD schema for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: typeof window !== 'undefined' ? `${window.location.origin}${item.href}` : item.href } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={`mb-8 flex items-center overflow-x-auto whitespace-nowrap py-2 text-sm font-medium text-slate-500 dark:text-slate-400 ${className}`}>
        <ol className="flex items-center gap-1.5 sm:gap-2">
          <li>
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400"
            >
              <Home className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </li>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-1.5 sm:gap-2">
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-700" />
                {isLast || !item.href ? (
                  <span
                    className="max-w-[180px] sm:max-w-[300px] md:max-w-md truncate rounded-lg px-2 py-1 font-semibold text-slate-900 dark:text-white"
                    aria-current={isLast ? 'page' : undefined}
                    title={item.label}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="max-w-[140px] sm:max-w-[200px] truncate rounded-lg px-2 py-1 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400"
                    title={item.label}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
