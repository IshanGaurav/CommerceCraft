'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button 
      onClick={handleShare}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 border shadow-2xs ${
        copied 
          ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 scale-105' 
          : 'border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300'
      }`}
      title="Share Product"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500 animate-in zoom-in-50 duration-200" /> : <Share2 className="h-3.5 w-3.5 text-indigo-500" />}
      {copied ? 'Copied Link!' : 'Share Product'}
    </button>
  );
}

