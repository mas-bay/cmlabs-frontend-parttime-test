import type { Metadata } from 'next';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'meal explorer',
    'ingredients',
    'recipes',
    'TheMealDB',
    'food inspiration',
    'cooking ideas',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FFF8EE] bg-[radial-gradient(circle_at_0%_0%,#FFF1A8_0%,transparent_38%),radial-gradient(circle_at_100%_0%,#FFD5A6_0%,transparent_34%),linear-gradient(180deg,#FFF9EF_0%,#FFF6E8_100%)] text-[#3A2610] antialiased">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
