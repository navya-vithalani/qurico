import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui';
import { CATEGORY_LABELS, getProductBySlug, PRODUCTS } from '@/data/products';
import { getReviewsForProduct } from '@/data/reviews';
import { Gallery } from '@/features/product/Gallery';
import { ProductDetailClient } from '@/features/product/ProductDetailClient';
import { formatRupees, getDiscountPercent } from '@/lib/format';
import { buildMetadata, SITE_NAME } from '@/lib/seo';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildMetadata({
      title: `Curio not found — ${SITE_NAME}`,
      description: 'This curiosity could not be found.',
      path: `/store/product/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${product.name} — ${SITE_NAME}`,
    description: product.description,
    path: `/store/product/${product.slug}`,
    image: product.images[0]?.src,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const discount = getDiscountPercent(product.price, product.mrp);
  const reviews = getReviewsForProduct(product.slug);

  return (
    <div className="space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
        <Link href="/store" className="hover:text-amethyst">
          Store
        </Link>{' '}
        /{' '}
        <Link
          href={`/store?category=${product.category}`}
          className="hover:text-amethyst"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>{' '}
        / <span className="font-medium text-iris">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <Gallery images={product.images} />

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lavender">{CATEGORY_LABELS[product.category]}</Badge>
            <Badge variant="lavender">{product.sku}</Badge>
            {discount > 0 ? <Badge variant="brass">{discount}% OFF</Badge> : null}
          </div>

          <h1 className="text-[30px] font-semibold leading-tight text-iris md:text-[40px]">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3">
            <span className="font-mono text-2xl font-bold text-iris">
              {formatRupees(product.price)}
            </span>
            {product.mrp && product.mrp > product.price ? (
              <span className="font-mono text-base text-ink/50 line-through">
                {formatRupees(product.mrp)}
              </span>
            ) : null}
          </div>

          <p className="text-base text-ink/85">{product.description}</p>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.06em] text-amethyst">
              Materials
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {product.materials.map((material) => (
                <li
                  key={material}
                  className="rounded-full bg-lavender px-3 py-1 text-sm text-ink"
                >
                  {material}
                </li>
              ))}
            </ul>
          </div>

          {(product.options.finishes ||
            product.options.engraving ||
            product.options.note) ? (
            <div className="rounded-[12px] bg-lavender/70 px-4 py-3 text-xs text-iris">
              <span className="font-mono uppercase tracking-[0.06em] text-amethyst">
                Customisable:
              </span>{' '}
              {[
                product.options.finishes
                  ? `${product.options.finishes.length} finishes`
                  : null,
                product.options.engraving
                  ? `engraving (${product.options.engraving.maxLength} chars)`
                  : null,
                product.options.note
                  ? `hidden note (${product.options.note.maxLength} chars)`
                  : null,
              ]
                .filter(Boolean)
                .join(' • ')}
            </div>
          ) : null}

          <ProductDetailClient product={product} />
        </div>
      </div>

      <section aria-label="Sample reviews" className="space-y-4">
        <h2 className="text-[22px] font-semibold text-iris">
          Curious notes from keepers
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-[12px] bg-surface p-5 shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-iris">
                  {review.author} • {review.city}
                </span>
                <Badge variant="lavender">Sample review</Badge>
              </div>
              <p className="mt-3 text-sm text-ink/85">
                &ldquo;{review.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
