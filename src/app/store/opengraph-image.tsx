import { ImageResponse } from 'next/og';

export const alt = 'qurico Store — curious little things';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function StoreOpenGraphImage() {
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
          background: '#F7F3EC',
          color: '#1C1426',
          border: '16px solid #3B2654',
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
          <span style={{ fontSize: 32, fontWeight: 700, color: '#3B2654' }}>
            qurico — curious little things
          </span>
          <span
            style={{
              fontSize: 22,
              padding: '8px 22px',
              borderRadius: 999,
              background: '#C89D54',
              color: '#1C1426',
              fontWeight: 700,
            }}
          >
            CURIOUS15 • 15% OFF
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: '#3B2654', lineHeight: 1.08 }}>
            The Curiosity Cabinet
          </div>
          <div style={{ fontSize: 30, color: '#6D4C8C' }}>
            Customisable lockets, pocket ciphers, keepsake puzzle boxes &amp; seal kits.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 22, color: '#3B2654', fontWeight: 600 }}>
          12 tactile curiosities • Free delivery ₹999+ • Demo Storefront
        </div>
      </div>
    ),
    size,
  );
}
