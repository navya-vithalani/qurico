import type { MetadataRoute } from 'next';
import { getSiteUrl, isIndexable } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  if (!isIndexable()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/store'],
        disallow: ['/store/checkout', '/store/orders'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
