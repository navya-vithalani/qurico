import { ImageResponse } from 'next/og';
import { CATEGORY_LABELS, getProductBySlug, PRODUCTS } from '@/data/products';
import { formatRupees, getDiscountPercent } from '@/lib/format';

export const alt = 'qurico curiosity';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const title = product?.name ?? 'qurico Curiosity';
  const category = product ? CATEGORY_LABELS[product.category] : 'Curio';
  const price = product ? formatRupees(product.price) : '';
  const discount = product ? getDiscountPercent(product.price, product.mrp) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#3B2654',
          color: '#F7F3EC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 600, color: '#C89D54' }}>
            qurico • curious little things
          </span>
          <span
            style={{
              fontSize: 20,
              padding: '8px 20px',
              borderRadius: 999,
              background: '#ECE5F0',
              color: '#3B2654',
              fontWeight: 600,
            }}
          >
            {category}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 62, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          {product ? (
            <div style={{ display: 'flex', fontSize: 26, color: '#ECE5F0', lineHeight: 1.4 }}>
              {`${product.description.slice(0, 130)}…`}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ fontSize: 40, fontWeight: 700, color: '#C89D54' }}>
              {price}
            </span>
            {discount > 0 ? (
              <span
                style={{
                  fontSize: 22,
                  padding: '6px 18px',
                  borderRadius: 999,
                  background: '#C89D54',
                  color: '#1C1426',
                  fontWeight: 700,
                }}
              >
                {discount}% OFF
              </span>
            ) : null}
          </div>
          <span style={{ fontSize: 22, color: '#ECE5F0' }}>
            Customise at qurico Store
          </span>
        </div>
      </div>
    ),
    size,
  );
}
