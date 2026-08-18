import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shopping Bag | CommerceCraft',
  description: 'Review your items, apply promotional coupons, and proceed to secure checkout.',
  alternates: {
    canonical: '/cart',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
