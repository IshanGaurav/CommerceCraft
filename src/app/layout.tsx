import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    template: '%s | CommerceCraft',
    default: 'CommerceCraft - The Future of E-Commerce',
  },
  description: 'Experience seamless shopping with next-generation performance, beautiful design, and a curated selection of premium products.',
  keywords: ['e-commerce', 'shopping', 'premium products', 'online store'],
  authors: [{ name: 'CommerceCraft Team' }],
  openGraph: {
    title: 'CommerceCraft - The Future of E-Commerce',
    description: 'Experience seamless shopping with next-generation performance and beautiful design.',
    url: 'https://commerce-craft.com',
    siteName: 'CommerceCraft',
    images: [
      {
        url: 'https://commerce-craft.com/og-image.jpg',
        width: 1200,
        height: 630,
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CommerceCraft - The Future of E-Commerce',
    description: 'Experience seamless shopping with next-generation performance.',
    creator: '@commercecraft',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
        <body className="min-h-full flex flex-col">
          <Providers>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
