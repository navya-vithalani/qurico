import type { Metadata } from 'next';
import { Badge, Button } from '@/components/ui';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `Checkout — ${SITE_NAME}`,
  description: 'Demo checkout for your qurico curiosities.',
  path: '/store/checkout',
  noIndex: true,
});

export default function CheckoutPlaceholderPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-[12px] bg-surface p-8 shadow-card">
      <Badge variant="brass">Demo checkout</Badge>
      <h1 className="text-[30px] font-semibold text-iris">Checkout</h1>
      <p className="text-base text-ink/80">
        Address book, PIN delivery estimates, and demo payment tabs (UPI QR, test card, and Cash on
        Delivery) will be wired here in Pass 3.
      </p>
      <div className="flex gap-3">
        <Button href="/store" variant="primary">
          Back to store
        </Button>
        <Button href="/store/orders" variant="secondary">
          View orders
        </Button>
      </div>
    </div>
  );
}
