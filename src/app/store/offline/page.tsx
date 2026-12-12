import type { Metadata } from 'next';
import { Badge, Button } from '@/components/ui';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `Offline — ${SITE_NAME}`,
  description: 'You are currently offline. Browse cached qurico curiosities.',
  path: '/store/offline',
  noIndex: true,
});

export default function StoreOfflinePage() {
  return (
    <div className="mx-auto max-w-xl space-y-6 rounded-[12px] bg-surface p-8 text-center shadow-card">
      <Badge variant="brass">Offline mode</Badge>
      <h1 className="text-[30px] font-semibold text-iris">
        The cabinet is off the grid
      </h1>
      <p className="text-base text-ink/80">
        This page wasn&apos;t cached yet, or your connection stepped away. You
        can still open the main store catalog once visited.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/store" variant="primary">
          Open cached store
        </Button>
      </div>
    </div>
  );
}
