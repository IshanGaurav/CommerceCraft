import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track Your Order | CommerceCraft',
  description: 'Track the real-time shipping and delivery status of your CommerceCraft order.',
  alternates: {
    canonical: '/track',
  },
  openGraph: {
    title: 'Track Your Order | CommerceCraft',
    description: 'Track the real-time shipping and delivery status of your CommerceCraft order.',
    url: '/track',
    siteName: 'CommerceCraft',
    type: 'website',
  },
};

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
