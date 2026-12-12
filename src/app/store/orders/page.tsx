import type { Metadata } from 'next';
import { Badge, Button } from '@/components/ui';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `My Orders — ${SITE_NAME}`,
  description: 'Saved demo order history for your qurico profile.',
  path: '/store/orders',
  noIndex: true,
});

export default function OrdersPlaceholderPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-[12px] bg-surface p-8 shadow-card">
      <Badge variant="lavender">Demo history</Badge>
      <h1 className="text-[30px] font-semibold text-iris">My Orders</h1>
      <p className="text-base text-ink/80">
        Your saved demo orders, custom engravings, and delivery addresses will appear here in Pass 3.
      </p>
      <Button href="/store" variant="primary">
        Explore curiosities
      </Button>
    </div>
  );
}
