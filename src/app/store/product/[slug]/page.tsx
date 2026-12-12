import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge, Button } from '@/components/ui';
import { CATEGORY_LABELS, getProductBySlug, PRODUCTS } from '@/data/products';
import { getReviewsForProduct } from '@/data/reviews';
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

export default async function ProductPlaceholderPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const image = product.images[0];
  const discount = getDiscountPercent(product.price, product.mrp);
  const reviews = getReviewsForProduct(product.slug);

  return (
    <div className="space-y-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
        <Link href="/store" className="hover:text-amethyst">
          Store
        </Link>{' '}
        /{' '}
        <span className="text-iris font-medium">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[12px] bg-lavender shadow-card">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            style={{
              objectPosition: image.position ?? '50% 50%',
              transform: image.scale ? `scale(${image.scale})` : undefined,
            }}
            className="object-cover"
          />
        </div>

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

          <div className="rounded-[12px] border border-iris/15 bg-surface p-4 text-sm">
            <p className="font-medium text-iris">Customisation options (coming in Pass 3)</p>
            <ul className="mt-1 list-disc pl-5 text-ink/75">
              {product.options.finishes ? (
                <li>
                  Finishes: {product.options.finishes.map((f) => f.label).join(', ')}
                </li>
              ) : null}
              {product.options.engraving ? (
                <li>Engraving up to {product.options.engraving.maxLength} characters</li>
              ) : null}
              {product.options.note ? (
                <li>Hidden rolled note up to {product.options.note.maxLength} characters</li>
              ) : null}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/store" variant="secondary">
              Back to catalog
            </Button>
          </div>
        </div>
      </div>

      <section aria-label="Sample reviews" className="space-y-4">
        <h2 className="text-[22px] font-semibold text-iris">Curious notes from keepers</h2>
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
              <p className="mt-3 text-sm text-ink/85">&ldquo;{review.quote}&rdquo;</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
