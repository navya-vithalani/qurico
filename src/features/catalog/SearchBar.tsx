'use client';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <label htmlFor="catalog-search" className="sr-only">
        Search curiosities by name, material, or tag
      </label>
      <input
        id="catalog-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, brass, walnut, cipher…"
        className="h-12 w-full rounded-[12px] border border-iris/20 bg-lavender pr-10 pl-4 text-base text-ink placeholder:text-ink/50 transition-colors focus:border-amethyst"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full px-2 py-1 text-xs text-ink/70 hover:bg-surface hover:text-ink cursor-pointer"
        >
          ✕
        </button>
      ) : null}
    </div>
  );
}
