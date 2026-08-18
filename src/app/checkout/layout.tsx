import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Checkout | CommerceCraft',
  description: 'Complete your purchase securely with multi-currency checkout, Stripe, and Razorpay encryption.',
  alternates: {
    canonical: '/checkout',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
