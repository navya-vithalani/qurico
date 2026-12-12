import type { Metadata } from 'next';
import { CheckoutClient } from '@/features/checkout/CheckoutClient';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `Checkout — ${SITE_NAME}`,
  description: 'Demo checkout for your qurico curiosities.',
  path: '/store/checkout',
  noIndex: true,
});

export default function CheckoutPage() {
  return <CheckoutClient />;
}
