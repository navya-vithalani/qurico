'use client';

import Link from 'next/link';
import { BrandMark, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/cart/CartContext';
import { SITE_NAME } from '@/lib/seo';
import { useStoreFilm } from './StoreProviders';

export function StoreHeader() {
  const { user, isAuthenticated, openSignInModal, signOut } = useAuth();
  const { itemCount, openDrawer, bumpKey } = useCart();
  const { openPromoFilm } = useStoreFilm();

  return (
    <header className="sticky top-0 z-30 border-b border-iris/10 bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-4 py-3 md:gap-4 md:px-8">
        <Link
          href="/store"
          className="shrink-0"
          aria-label={`${SITE_NAME} store home`}
        >
          <BrandMark
            variant="lockup"
            tone="iris"
            height={34}
            className="sm:hidden"
          />
          <BrandMark
            variant="lockup"
            tone="iris"
            height={40}
            className="hidden sm:inline-flex"
          />
        </Link>

        <nav
          aria-label="Store navigation"
          className="flex items-center gap-1.5 text-sm font-medium sm:gap-3"
        >
          <Link
            href="/store"
            className="hidden text-ink/80 transition-colors hover:text-amethyst md:inline"
          >
            Catalog
          </Link>
          <Link
            href="/store/orders"
            className="rounded-full px-2.5 py-1.5 text-xs text-ink/80 transition-colors hover:bg-lavender hover:text-iris sm:text-sm"
          >
            Orders
          </Link>
          <button
            type="button"
            onClick={openPromoFilm}
            aria-label="Watch promo film"
            className="hidden items-center gap-1 rounded-full border border-iris/25 px-3 py-1.5 text-xs text-iris transition-colors hover:bg-lavender sm:inline-flex cursor-pointer"
          >
            <span aria-hidden="true">▶</span>
            <span>Film</span>
          </button>
          <Link
            href="/"
            className="hidden rounded-full border border-iris/25 px-3 py-1.5 text-xs text-iris transition-colors hover:bg-lavender lg:inline-flex"
          >
            Story
          </Link>

          {isAuthenticated && user ? (
            <button
              type="button"
              onClick={signOut}
              title={`Signed in as ${user.email}. Click to sign out.`}
              aria-label={`Signed in as ${user.name}. Click to sign out.`}
              className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1.5 text-xs font-medium text-iris transition-colors hover:bg-iris/15 sm:px-3 cursor-pointer"
            >
              <span className="max-w-[56px] truncate sm:max-w-[96px]">
                {user.name}
              </span>
              <span className="hidden text-ink/50 sm:inline">• Sign out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={openSignInModal}
              className="rounded-full bg-lavender px-3 py-1.5 text-xs font-medium text-iris transition-colors hover:bg-iris/15 cursor-pointer"
            >
              Sign in
            </button>
          )}

          <Button
            variant="primary"
            size="sm"
            onClick={openDrawer}
            className="px-3 sm:px-4"
            aria-label={`Open cabinet cart (${itemCount} items)`}
          >
            <span className="text-xs sm:text-sm">Cabinet</span>
            <span
              key={bumpKey}
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brass px-1.5 font-mono text-xs font-bold text-ink ${
                bumpKey > 0 ? 'animate-cart-bump' : ''
              }`}
            >
              {itemCount}
            </span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
