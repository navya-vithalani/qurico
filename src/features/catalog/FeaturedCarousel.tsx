'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Badge, Button } from '@/components/ui';
import { CATEGORY_LABELS } from '@/data/products';
import { useCart } from '@/features/cart/CartContext';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import type { Product } from '@/lib/types';

export interface FeaturedCarouselProps {
  products: Product[];
}

export function FeaturedCarousel({ products }: FeaturedCarouselProps) {
  const { addToCart } = useCart();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = products.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  function go(delta: number) {
    setActive((prev) => (prev + delta + count) % count);
  }

  return (
    <section
      aria-label="Featured curiosities"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      className="relative overflow-hidden rounded-[12px] bg-iris text-parchment shadow-card"
    >
      <div
        className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {products.map((product, idx) => {
          const image = product.images[0];
          const discount = getDiscountPercent(product.price, product.mrp);
          const defaultFinish = product.options.finishes?.[0]?.id;

          return (
            <div
              key={product.slug}
              aria-hidden={idx !== active}
              className="grid w-full shrink-0 md:grid-cols-12"
            >
              <Link
                href={`/store/product/${product.slug}`}
                tabIndex={idx === active ? 0 : -1}
                className="group relative aspect-[4/3] overflow-hidden bg-lavender md:col-span-6 md:aspect-auto md:min-h-[340px]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{
                    objectPosition: image.position ?? '50% 50%',
                    transform: image.scale ? `scale(${image.scale})` : undefined,
                  }}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {discount > 0 ? (
                  <span className="absolute top-4 left-4">
                    <Badge variant="brass">{discount}% OFF</Badge>
                  </span>
                ) : null}
              </Link>

              <div className="flex flex-col justify-between gap-5 p-6 md:col-span-6 md:p-8 lg:p-10">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="brass">Featured curio</Badge>
                    <span className="font-mono text-xs uppercase tracking-[0.06em] text-parchment/75">
                      {CATEGORY_LABELS[product.category]}
                    </span>
                  </div>

                  <h2 className="text-[24px] font-semibold leading-tight text-parchment md:text-[32px]">
                    {product.name}
                  </h2>

                  <p className="line-clamp-3 text-sm text-parchment/85 md:text-base">
                    {product.description}
                  </p>

                  {product.options.finishes ? (
                    <div className="flex items-center gap-2 pt-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-parchment/70">
                        Finishes:
                      </span>
                      <div className="flex items-center gap-1.5">
                        {product.options.finishes.map((finish) => (
                          <span
                            key={finish.id}
                            title={finish.label}
                            className="h-4 w-4 rounded-full border border-parchment/60"
                            style={{ backgroundColor: finish.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="space-y-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-2xl font-bold text-brass">
                      {formatRupees(product.price)}
                    </span>
                    {product.mrp && product.mrp > product.price ? (
                      <span className="font-mono text-sm text-parchment/55 line-through">
                        {formatRupees(product.mrp)}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      href={`/store/product/${product.slug}`}
                      variant="brass"
                      tabIndex={idx === active ? 0 : -1}
                    >
                      Customise &amp; inspect
                    </Button>
                    <Button
                      variant="secondary"
                      tabIndex={idx === active ? 0 : -1}
                      onClick={() =>
                        addToCart(
                          product.slug,
                          defaultFinish ? { finish: defaultFinish } : {},
                          1,
                        )
                      }
                      className="border-parchment/45 text-parchment hover:bg-parchment/10"
                    >
                      Quick add
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel controls */}
      <div className="flex items-center justify-between border-t border-parchment/15 bg-ink/25 px-6 py-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Featured slides">
          {products.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show ${item.name}`}
              onClick={() => setActive(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === active ? 'w-7 bg-brass' : 'w-2.5 bg-parchment/40 hover:bg-parchment/70'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous featured curio"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-parchment/30 text-sm text-parchment transition-colors hover:bg-parchment/15 cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next featured curio"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-parchment/30 text-sm text-parchment transition-colors hover:bg-parchment/15 cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
