import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandMark } from '@/components/ui';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/seo';

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-parchment text-ink">
      <header className="sticky top-0 z-30 border-b border-iris/10 bg-parchment/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link href="/store" className="shrink-0" aria-label={`${SITE_NAME} store home`}>
            <BrandMark variant="lockup" tone="iris" height={40} />
          </Link>

          <nav aria-label="Store navigation" className="flex items-center gap-4 text-sm font-medium">
            <Link href="/store" className="text-ink/80 transition-colors hover:text-amethyst">
              Catalog
            </Link>
            <Link href="/store/orders" className="text-ink/80 transition-colors hover:text-amethyst">
              My Orders
            </Link>
            <Link href="/store/checkout" className="text-ink/80 transition-colors hover:text-amethyst">
              Checkout
            </Link>
            <Link
              href="/"
              className="hidden rounded-full border border-iris/25 px-3 py-1 text-xs text-iris transition-colors hover:bg-lavender sm:inline-flex"
            >
              Story
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 md:px-8">
        {children}
      </main>

      <footer className="border-t border-iris/10 bg-iris text-parchment">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 text-sm md:flex-row md:items-center md:px-8">
          <div className="flex items-center gap-3">
            <BrandMark variant="wordmark" tone="gold" height={34} />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-parchment/80">
            <Link href="/store" className="hover:text-brass">
              Store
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
