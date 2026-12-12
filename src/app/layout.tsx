import type { Metadata, Viewport } from 'next';
import { Outfit, Space_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import {
  buildMetadata,
  getOrganizationJsonLd,
  getSiteUrl,
  getWebsiteJsonLd,
  SITE_NAME,
  SITE_TAGLINE,
} from '@/lib/seo';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#3B2654',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...buildMetadata({
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      'Tactile, customisable curiosities with secret compartments, pocket ciphers, and keepsake relics.',
    path: '/',
  }),
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'default',
  },
  icons: {
    icon: '/brand/icon-192.png',
    apple: '/brand/icon-192.png',
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${spaceMono.variable}`}>
      <body className="min-h-dvh bg-parchment font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([getOrganizationJsonLd(), getWebsiteJsonLd()]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
