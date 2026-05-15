import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import { SEO_CONFIG } from '@/config/seo';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.siteUrl),
  title: 'RAFKUW - Premium HVAC & Building Maintenance Kuwait',
  description: SEO_CONFIG.description,
  keywords: SEO_CONFIG.keywords.en.join(', '),
  authors: [{ name: 'RAFKUW Team' }],
  creator: 'RAFKUW',
  publisher: 'RAFKUW',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_KW'],
    url: SEO_CONFIG.siteUrl,
    title: 'RAFKUW - Premium HVAC & Building Maintenance Kuwait',
    description: SEO_CONFIG.description,
    siteName: SEO_CONFIG.siteName,
    images: [
      {
        url: `${SEO_CONFIG.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'RAFKUW - Repair & Fix Kuwait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAFKUW - Premium HVAC & Building Maintenance Kuwait',
    description: SEO_CONFIG.description,
    creator: SEO_CONFIG.twitterHandle,
    images: [`${SEO_CONFIG.siteUrl}/og-image.png`],
  },
  alternates: {
    canonical: SEO_CONFIG.siteUrl,
    languages: {
      'en-US': `${SEO_CONFIG.siteUrl}/en`,
      'ar-KW': `${SEO_CONFIG.siteUrl}/ar`,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0052CC" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SEO_CONFIG.localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SEO_CONFIG.organizationSchema) }}
        />
      </head>
      <body className={`${montserrat.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
