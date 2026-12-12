import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui';
import { CATEGORY_LABELS } from '@/data/products';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import type { Product } from '@/lib/types';

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];
  const discount = getDiscountPercent(product.price, product.mrp);

  return (
    <Link
      href={`/store/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-[12px] bg-surface shadow-card transition-transform duration-150 ease-out hover:-translate-y-1"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-lavender">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          style={{
            objectPosition: image.position ?? '50% 50%',
            transform: image.scale ? `scale(${image.scale})` : undefined,
          }}
          className="object-cover transition-transform duration-200"
        />
        {discount > 0 ? (
          <span className="absolute top-3 left-3">
            <Badge variant="brass">{discount}% OFF</Badge>
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-amethyst">
            {CATEGORY_LABELS[product.category]}
          </p>
          <h2 className="mt-1 text-base font-medium leading-snug text-ink group-hover:text-iris">
            {product.name}
          </h2>
        </div>

        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-mono text-base font-bold text-iris">
            {formatRupees(product.price)}
          </span>
          {product.mrp && product.mrp > product.price ? (
            <span className="font-mono text-xs text-ink/50 line-through">
              {formatRupees(product.mrp)}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
