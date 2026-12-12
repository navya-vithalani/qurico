'use client';

import Link from 'next/link';
import { BrandMark } from '@/components/ui';
import { SITE_TAGLINE } from '@/lib/seo';

const FOOTER_LINKS = [
  { label: 'Store', href: '/store' },
  { label: 'Wearable Curios', href: '/store?category=wearable' },
  { label: 'Pocket Ciphers', href: '/store?category=cipher' },
  { label: 'Home Relics', href: '/store?category=relic' },
  { label: 'Custom Kits', href: '/store?category=kit' },
  { label: 'My Orders', href: '/store/orders' },
] as const;

export interface FooterProps {
  onWatchFilm?: () => void;
}

export function Footer({ onWatchFilm }: FooterProps) {
  return (
    <footer
      aria-label="Landing footer"
      className="pointer-events-auto flex max-h-[15vh] w-full items-center justify-between gap-4 border-t border-parchment/15 bg-iris/75 px-6 py-3 text-parchment backdrop-blur-md md:px-12"
    >
      <div className="flex shrink-0 items-center gap-3">
        <BrandMark variant="wordmark" tone="gold" height={28} />
      </div>

      <nav
        aria-label="Quick store links"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-parchment/90 md:text-sm"
      >
        {FOOTER_LINKS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="whitespace-nowrap transition-colors hover:text-brass"
          >
            {item.label}
          </Link>
        ))}
        {onWatchFilm ? (
          <button
            type="button"
            onClick={onWatchFilm}
            className="whitespace-nowrap text-brass transition-colors hover:text-parchment cursor-pointer"
          >
            ▶ Watch film
          </button>
        ) : null}
      </nav>

      <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-brass lg:inline">
        Demo site • {SITE_TAGLINE}
      </span>
      <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-brass lg:hidden">
        Demo site
      </span>
    </footer>
  );
}
