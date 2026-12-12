import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui';
import { ACTIVE_OFFER } from '@/data/offers';
import { CATEGORY_LABELS, PRODUCTS } from '@/data/products';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import { buildMetadata, SITE_NAME, SITE_TAGLINE } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} Store — ${SITE_TAGLINE}`,
  description:
    'Browse 12 tactile curiosities: wearable lockets, pocket ciphers, keepsake puzzle boxes, and custom kits.',
  path: '/store',
});

export default function StoreCatalogPlaceholderPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 rounded-[12px] bg-lavender px-6 py-5 md:flex-row md:items-center">
        <div>
          <h1 className="text-[30px] font-semibold leading-tight text-iris md:text-[40px]">
            The Curiosity Cabinet
          </h1>
          <p className="mt-1 text-base text-ink/75">
            Tactile trinkets, secret compartments, small wonders.
          </p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto">
          <Badge variant="brass">{ACTIVE_OFFER.code}</Badge>
          <span className="text-sm font-medium text-iris">{ACTIVE_OFFER.label}</span>
        </div>
      </section>

      <section aria-label="Product catalog">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {PRODUCTS.map((product) => {
            const image = product.images[0];
            const discount = getDiscountPercent(product.price, product.mrp);

            return (
              <Link
                key={product.slug}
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
          })}
        </div>
      </section>
    </div>
  );
}
