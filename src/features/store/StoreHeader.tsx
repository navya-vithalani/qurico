'use client';

import Link from 'next/link';
import { BrandMark, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/AuthContext';
import { useCart } from '@/features/cart/CartContext';
import { SITE_NAME } from '@/lib/seo';

export function StoreHeader() {
  const { user, isAuthenticated, openSignInModal, signOut } = useAuth();
  const { itemCount, openDrawer, bumpKey } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-iris/10 bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 md:px-8">
        <Link
          href="/store"
          className="shrink-0"
          aria-label={`${SITE_NAME} store home`}
        >
          <BrandMark variant="lockup" tone="iris" height={38} />
        </Link>

        <nav
          aria-label="Store navigation"
          className="flex items-center gap-2 sm:gap-4 text-sm font-medium"
        >
          <Link
            href="/store"
            className="hidden text-ink/80 transition-colors hover:text-amethyst sm:inline"
          >
            Catalog
          </Link>
          <Link
            href="/store/orders"
            className="text-ink/80 transition-colors hover:text-amethyst"
          >
            Orders
          </Link>
          <Link
            href="/"
            className="hidden rounded-full border border-iris/25 px-3 py-1 text-xs text-iris transition-colors hover:bg-lavender md:inline-flex"
          >
            Story
          </Link>

          {isAuthenticated && user ? (
            <button
              type="button"
              onClick={signOut}
              title={`Signed in as ${user.email}. Click to sign out.`}
              className="hidden items-center gap-1.5 rounded-full bg-lavender px-3 py-1.5 text-xs font-medium text-iris hover:bg-iris/15 sm:inline-flex cursor-pointer"
            >
              <span className="max-w-[96px] truncate">{user.name}</span>
              <span className="text-ink/50">• Sign out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={openSignInModal}
              className="rounded-full bg-lavender px-3.5 py-2 text-xs font-medium text-iris transition-colors hover:bg-iris/15 cursor-pointer"
            >
              Sign in
            </button>
          )}

          <Button
            variant="primary"
            size="sm"
            onClick={openDrawer}
            aria-label={`Open cabinet cart (${itemCount} items)`}
          >
            <span>Cabinet</span>
            <span
              key={bumpKey}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brass px-1.5 font-mono text-xs font-bold text-ink transition-transform duration-150"
            >
              {itemCount}
            </span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
