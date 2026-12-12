'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Badge, Button } from '@/components/ui';
import { ACTIVE_OFFER } from '@/data/offers';
import { PRODUCTS } from '@/data/products';
import { getDiscountPercent } from '@/lib/format';
import { Filters, type CategoryFilter } from './Filters';
import { ProductCard } from './ProductCard';
import { SearchBar } from './SearchBar';
import { Sort, type SortOption } from './Sort';

const VALID_CATEGORIES = new Set<CategoryFilter>([
  'all',
  'wearable',
  'cipher',
  'relic',
  'kit',
]);

function parseCategory(raw: string | null): CategoryFilter {
  if (raw && VALID_CATEGORIES.has(raw as CategoryFilter)) {
    return raw as CategoryFilter;
  }
  return 'all';
}

export function ProductGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = parseCategory(searchParams.get('category'));

  const [query, setQuery] = useState('');
  const [categoryOverride, setCategoryOverride] = useState<CategoryFilter | null>(
    null,
  );
  const [sort, setSort] = useState<SortOption>('featured');

  const category = categoryOverride ?? initialCategory;

  function handleCategoryChange(next: CategoryFilter) {
    setCategoryOverride(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === 'all') {
      params.delete('category');
    } else {
      params.set('category', next);
    }
    const qs = params.toString();
    router.replace(qs ? `/store?${qs}` : '/store', { scroll: false });
  }

  function handleReset() {
    setQuery('');
    setSort('featured');
    handleCategoryChange('all');
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (!q) return true;
      const haystack = [
        product.name,
        product.description,
        ...product.materials,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'discount-desc') {
        return (
          getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp)
        );
      }
      return (a.featured ?? 99) - (b.featured ?? 99);
    });
  }, [query, category, sort]);

  return (
    <div className="space-y-6">
      {/* Promo banner (PRD S5) */}
      <section className="flex flex-col justify-between gap-4 rounded-[12px] bg-lavender px-6 py-5 md:flex-row md:items-center">
        <div>
          <h1 className="text-[30px] font-semibold leading-tight text-iris md:text-[40px]">
            The Curiosity Cabinet
          </h1>
          <p className="mt-1 text-base text-ink/75">
            Tactile trinkets, secret compartments, small wonders.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 self-start rounded-[12px] bg-surface px-4 py-2.5 shadow-card md:self-auto">
          <Badge variant="brass">{ACTIVE_OFFER.code}</Badge>
          <span className="text-sm font-medium text-iris">
            {ACTIVE_OFFER.label} • Free delivery ₹999+
          </span>
        </div>
      </section>

      {/* Search & Sort controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar value={query} onChange={setQuery} />
        <Sort value={sort} onChange={setSort} />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Filters value={category} onChange={handleCategoryChange} />
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink/60">
          {filtered.length} {filtered.length === 1 ? 'curio' : 'curios'}
        </p>
      </div>

      {/* Results or empty state (DESIGN.md voice + PRD S6) */}
      {filtered.length === 0 ? (
        <div className="rounded-[12px] bg-surface px-6 py-12 text-center shadow-card">
          <p className="text-[20px] font-medium text-iris">
            Nothing hiding here. Try another word.
          </p>
          <p className="mt-2 text-sm text-ink/70">
            Clear your search or switch categories to explore all 12 curiosities.
          </p>
          <div className="mt-6">
            <Button variant="primary" onClick={handleReset}>
              Reset filters
            </Button>
          </div>
        </div>
      ) : (
        <section aria-label="Product catalog">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
