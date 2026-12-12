import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProductGrid } from '@/features/catalog/ProductGrid';
import { buildMetadata, SITE_NAME, SITE_TAGLINE } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} Store — ${SITE_TAGLINE}`,
  description:
    'Browse 12 tactile curiosities: wearable lockets, pocket ciphers, keepsake puzzle boxes, and custom kits.',
  path: '/store',
});

export default function StorePage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[12px] bg-lavender p-8 text-sm text-iris">
          Opening the curiosity cabinet…
        </div>
      }
    >
      <ProductGrid />
    </Suspense>
  );
}
