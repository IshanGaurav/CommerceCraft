import React from 'react';
import Link from 'next/link';
import { PackageOpen, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: React.ReactNode | React.ElementType | any;
  actionLabel?: string;
  actionText?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  actionText,
  actionHref,
  onAction,
  className = '',
}: EmptyStateProps) {
  const label = actionLabel || actionText;
  const IconComponent = typeof icon === 'function' || (typeof icon === 'object' && !React.isValidElement(icon)) ? icon : null;

  return (
    <div className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white/80 to-slate-50/50 p-12 text-center shadow-sm backdrop-blur-xl dark:border-slate-800/80 dark:from-slate-900/80 dark:to-slate-950/50 ${className}`}>
      {/* Decorative background glow */}
      <div className="absolute -top-24 left-1/2 -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-inner dark:bg-indigo-950/50 dark:text-indigo-400">
        {React.isValidElement(icon) ? (
          icon
        ) : IconComponent ? (
          <IconComponent className="h-10 w-10 stroke-[1.5]" />
        ) : (
          <PackageOpen className="h-10 w-10 stroke-[1.5]" />
        )}
      </div>

      <h3 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mb-8 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {description}
      </p>

      {label && (
        actionHref ? (
          <Link
            href={actionHref}
            className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            {label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <button
            onClick={onAction}
            className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500 hover:shadow-indigo-600/35 hover:-translate-y-0.5 active:translate-y-0"
          >
            {label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        )
      )}
    </div>
  );
}

