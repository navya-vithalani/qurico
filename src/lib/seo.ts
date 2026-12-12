import type { Metadata } from 'next';

export const SITE_NAME = 'qurico';
export const SITE_TAGLINE = 'curious little things';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return 'https://qurico.vercel.app';
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}

export function isIndexable(): boolean {
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === 'production';
  }
  return process.env.NODE_ENV === 'production';
}

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: MetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const allowIndex = !noIndex && isIndexable();

  const resolvedImage = image
    ? [
        {
          url: image.startsWith('http') ? image : `${siteUrl}${image}`,
          alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
        },
      ]
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      ...(resolvedImage ? { images: resolvedImage } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(resolvedImage ? { images: resolvedImage.map((img) => img.url) } : {}),
    },
  };
}

export function getOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.png`,
    slogan: SITE_TAGLINE,
  };
}

export function getWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    description: `${SITE_NAME} — ${SITE_TAGLINE}. Tactile, customisable curiosities with hidden compartments.`,
  };
}
