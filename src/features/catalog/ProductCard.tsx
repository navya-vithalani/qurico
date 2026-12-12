'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui';
import { CATEGORY_LABELS } from '@/data/products';
import { useCart } from '@/features/cart/CartContext';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import type { Product } from '@/lib/types';

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const image = product.images[0];
  const discount = getDiscountPercent(product.price, product.mrp);
  const defaultFinish = product.options.finishes?.[0]?.id;

  const customTags: string[] = [];
  if (product.options.engraving) customTags.push('Engravable');
  if (product.options.note) customTags.push('Secret note');

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[12px] bg-surface shadow-card transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgb(28_20_38/0.14)]">
      <Link
        href={`/store/product/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-lavender"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          style={{
            objectPosition: image.position ?? '50% 50%',
            transform: image.scale ? `scale(${image.scale})` : undefined,
          }}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06]"
        />

        {discount > 0 ? (
          <span className="absolute top-3 left-3 z-10">
            <Badge variant="brass">{discount}% OFF</Badge>
          </span>
        ) : null}

        {/* Hover/focus expand peek tray over bottom of artwork (desktop) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] md:grid">
          <div className="overflow-hidden">
            <div className="border-t border-iris/10 bg-surface/95 px-3.5 py-3 backdrop-blur-sm">
              <p className="line-clamp-2 text-xs leading-relaxed text-ink/85">
                {product.description}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-amethyst">
                  {customTags.join(' • ') || 'Ready to carry'}
                </span>
                <span className="font-mono text-xs font-semibold text-iris">
                  Peek →
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-amethyst sm:text-[11px]">
              {CATEGORY_LABELS[product.category]}
            </p>
            {product.options.finishes ? (
              <div className="flex items-center gap-1" aria-label="Available finishes">
                {product.options.finishes.slice(0, 3).map((finish) => (
                  <span
                    key={finish.id}
                    title={finish.label}
                    className="h-2.5 w-2.5 rounded-full border border-ink/20"
                    style={{ backgroundColor: finish.hex }}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <Link
            href={`/store/product/${product.slug}`}
            className="mt-1 block text-sm font-medium leading-snug text-ink transition-colors group-hover:text-iris sm:text-base"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="font-mono text-sm font-bold text-iris sm:text-base">
              {formatRupees(product.price)}
            </span>
            {product.mrp && product.mrp > product.price ? (
              <span className="font-mono text-[11px] text-ink/50 line-through sm:text-xs">
                {formatRupees(product.mrp)}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart(
                product.slug,
                defaultFinish ? { finish: defaultFinish } : {},
                1,
              )
            }
            aria-label={`Quick add ${product.name} to cabinet`}
            className="rounded-full bg-lavender px-2.5 py-1 text-xs font-medium text-iris transition-all duration-150 hover:bg-iris hover:text-parchment active:scale-[0.96] cursor-pointer"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}
