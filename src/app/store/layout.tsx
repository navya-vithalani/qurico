import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandMark } from '@/components/ui';
import { StoreProviders } from '@/features/store/StoreProviders';
import { SITE_TAGLINE } from '@/lib/seo';

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-parchment text-ink">
      <StoreProviders>{children}</StoreProviders>

      <footer className="border-t border-iris/10 bg-iris text-parchment">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 text-sm md:flex-row md:items-center md:px-8">
          <div className="flex items-center gap-3">
            <BrandMark variant="wordmark" tone="gold" height={34} />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-parchment/80">
            <Link href="/store" className="hover:text-brass">
              Store
            </Link>
            <Link href="/store?category=wearable" className="hover:text-brass">
              Wearable Curios
            </Link>
            <Link href="/store?category=cipher" className="hover:text-brass">
              Pocket Ciphers
            </Link>
            <Link href="/store?category=relic" className="hover:text-brass">
              Home Relics
            </Link>
            <Link href="/store?category=kit" className="hover:text-brass">
              Custom Kits
            </Link>
            <Link href="/store/orders" className="hover:text-brass">
              My Orders
            </Link>
            <Link href="/" className="hover:text-brass">
              Story
            </Link>
            <span className="font-mono uppercase tracking-[0.06em] text-brass">
              Demo site • {SITE_TAGLINE}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
