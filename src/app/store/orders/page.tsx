import type { Metadata } from 'next';
import { OrderList } from '@/features/orders/OrderList';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `My Orders — ${SITE_NAME}`,
  description: 'Saved demo order history for your qurico profile.',
  path: '/store/orders',
  noIndex: true,
});

export default function OrdersPage() {
  return <OrderList />;
}
