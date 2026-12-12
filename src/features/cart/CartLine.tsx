'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS_BY_SLUG } from '@/data/products';
import { formatRupees } from '@/lib/format';
import type { CartLine as CartLineType } from '@/lib/types';

export interface CartLineProps {
  line: CartLineType;
  onUpdateQty: (lineId: string, qty: number) => void;
  onRemove: (lineId: string) => void;
  onNavigate?: () => void;
}

export function CartLine({
  line,
  onUpdateQty,
  onRemove,
  onNavigate,
}: CartLineProps) {
  const product = PRODUCTS_BY_SLUG[line.slug];
  if (!product) return null;

  const image = product.images[0];
  const finishLabel = line.custom.finish
    ? product.options.finishes?.find((f) => f.id === line.custom.finish)?.label ??
      line.custom.finish
    : null;

  return (
    <li className="flex gap-3.5 rounded-[12px] border border-iris/10 bg-parchment/60 p-3">
      <Link
        href={`/store/product/${product.slug}`}
        onClick={onNavigate}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[12px] bg-lavender"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="80px"
          style={{
            objectPosition: image.position ?? '50% 50%',
            transform: image.scale ? `scale(${image.scale})` : undefined,
          }}
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/store/product/${product.slug}`}
              onClick={onNavigate}
              className="block truncate text-sm font-medium text-iris hover:text-amethyst"
            >
              {product.name}
            </Link>
            <div className="mt-1 space-y-0.5 text-xs text-ink/75">
              {finishLabel ? <p>Finish: {finishLabel}</p> : null}
              {line.custom.engraving ? (
                <p className="font-mono text-[11px]">
                  Engraving: &ldquo;{line.custom.engraving}&rdquo;
                </p>
              ) : null}
              {line.custom.note ? (
                <p className="truncate italic">
                  Note: &ldquo;{line.custom.note}&rdquo;
                </p>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRemove(line.id)}
            aria-label={`Remove ${product.name} from cart`}
            className="text-xs text-ink/55 hover:text-error cursor-pointer"
          >
            Remove
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-full border border-iris/20 bg-surface">
            <button
              type="button"
              onClick={() => onUpdateQty(line.id, line.qty - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="h-7 w-7 text-sm text-iris hover:bg-lavender rounded-l-full cursor-pointer"
            >
              −
            </button>
            <span className="min-w-7 text-center font-mono text-xs font-bold text-ink">
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQty(line.id, line.qty + 1)}
              aria-label={`Increase quantity of ${product.name}`}
              className="h-7 w-7 text-sm text-iris hover:bg-lavender rounded-r-full cursor-pointer"
            >
              +
            </button>
          </div>

          <span className="font-mono text-sm font-bold text-iris">
            {formatRupees(product.price * line.qty)}
          </span>
        </div>
      </div>
    </li>
  );
}
