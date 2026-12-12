'use client';

export type SortOption = 'featured' | 'price-asc' | 'discount-desc';

export interface SortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function Sort({ value, onChange }: SortProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="catalog-sort" className="text-sm font-medium text-ink/75 whitespace-nowrap">
        Sort by
      </label>
      <select
        id="catalog-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="h-12 rounded-[12px] border border-iris/20 bg-lavender px-3.5 text-sm font-medium text-ink focus:border-amethyst cursor-pointer"
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="discount-desc">Biggest Discount</option>
      </select>
    </div>
  );
}
