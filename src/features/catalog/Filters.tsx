'use client';

import { CATEGORY_LABELS } from '@/data/products';
import type { Category } from '@/lib/types';

export type CategoryFilter = Category | 'all';

const FILTER_ORDER: CategoryFilter[] = ['all', 'wearable', 'cipher', 'relic', 'kit'];

export interface FiltersProps {
  value: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
}

export function Filters({ value, onChange }: FiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter curiosities by category"
      className="flex flex-wrap gap-2"
    >
      {FILTER_ORDER.map((category) => {
        const selected = value === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(category)}
            className={`h-10 rounded-full px-4 text-sm font-medium transition-colors duration-150 cursor-pointer ${
              selected
                ? 'bg-iris text-parchment shadow-xs'
                : 'bg-lavender text-ink hover:bg-iris/15'
            }`}
          >
            {CATEGORY_LABELS[category]}
          </button>
        );
      })}
    </div>
  );
}
