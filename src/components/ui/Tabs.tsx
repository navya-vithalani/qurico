'use client';

import type { KeyboardEvent, ReactNode } from 'react';

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  content: ReactNode;
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  ariaLabel?: string;
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel = 'Tabs',
}: TabsProps<T>) {
  const activeItem = items.find((item) => item.id === value) ?? items[0];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + items.length) % items.length;
    onChange(items[nextIndex].id);
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex flex-wrap gap-2 rounded-[12px] bg-lavender p-1.5"
      >
        {items.map((item, idx) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                selected
                  ? 'bg-iris text-parchment shadow-xs'
                  : 'text-ink/80 hover:text-iris'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeItem ? (
        <div role="tabpanel" className="mt-4">
          {activeItem.content}
        </div>
      ) : null}
    </div>
  );
}
