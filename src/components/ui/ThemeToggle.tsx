'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/60 bg-white/50 dark:border-slate-800/60 dark:bg-slate-900/50"></div>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-600 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:bg-slate-50 hover:text-indigo-600 hover:shadow-md hover:scale-105 active:scale-95 dark:border-slate-800/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800 dark:hover:text-amber-400"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110 text-amber-400" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 text-indigo-600" />
      )}
    </button>
  );
}

