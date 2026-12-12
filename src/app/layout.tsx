import type { Metadata } from 'next';
import { Outfit, Space_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import {
  buildMetadata,
  getOrganizationJsonLd,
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

export const metadata: Metadata = {
  ...buildMetadata({
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      'Tactile, customisable curiosities with secret compartments, pocket ciphers, and keepsake relics.',
    path: '/',
  }),
  icons: {
    icon: '/brand/icon-192.png',
    apple: '/brand/icon-192.png',
  },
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
