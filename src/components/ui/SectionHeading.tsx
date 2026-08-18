import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  actionHref?: string;
}

export function SectionHeading({ title, subtitle, actionText, actionHref }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200/60 pb-5 sm:flex-row sm:items-end dark:border-slate-800/60">
      <div className="relative">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        )}
        {/* Decorative gradient underline */}
        <div className="absolute -bottom-5 left-0 h-1 w-20 rounded-full bg-gradient-to-r from-indigo-600 to-amber-500" />
      </div>
      {actionText && actionHref && (
        <Link 
          href={actionHref}
          className="group inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 shadow-xs transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-600 hover:shadow-sm dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-400"
        >
          {actionText}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

