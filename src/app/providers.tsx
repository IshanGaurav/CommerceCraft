'use client';

import { ThemeProvider } from 'next-themes';
import dynamic from 'next/dynamic';
import { CartSync } from '@/components/cart/CartSync';
import { WishlistSync } from '@/components/wishlist/WishlistSync';

const CommandPalette = dynamic(
  () => import('@/components/ui/CommandPalette').then((mod) => mod.CommandPalette),
  { ssr: false }
);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <CartSync />
      <WishlistSync />
      <CommandPalette />
      {children}
    </ThemeProvider>
  );
}
