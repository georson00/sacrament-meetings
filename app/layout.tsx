import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL || 'http://localhost:3000'
  ),
  title: {
    default: 'Sacrament Meeting Planner | Lynbrook Ward',
    template: '%s | Lynbrook Ward',
  },
  description:
    'View sacrament meeting programs, hymns, speakers, and announcements for Lynbrook Ward.',
  applicationName: 'Sacrament Meeting Planner',
  openGraph: {
    title: 'Sacrament Meeting Planner | Lynbrook Ward',
    description:
      'Explore current and upcoming sacrament meeting programs for Lynbrook Ward.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Sacrament Meeting Planner',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} flex min-h-screen flex-col bg-gray-50 text-gray-900 antialiased`}
      >
        <Suspense
  fallback={
    <div
      className="h-24 border-b border-gray-200 bg-white"
      aria-hidden="true"
    />
  }
>
  <Header />
</Suspense>

        <div className="flex-1">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
