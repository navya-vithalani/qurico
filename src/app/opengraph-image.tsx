import { ImageResponse } from 'next/og';

export const alt = 'qurico — curious little things';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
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
          <span
            style={{
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: '0.02em',
              color: '#C89D54',
            }}
          >
            qurico • curious little things
          </span>
          <span
            style={{
              fontSize: 20,
              padding: '8px 20px',
              borderRadius: 999,
              background: '#C89D54',
              color: '#1C1426',
              fontWeight: 600,
            }}
          >
            Curiosity Studio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08 }}>
            Little objects with secrets.
          </div>
          <div style={{ fontSize: 30, color: '#ECE5F0' }}>
            Tactile trinkets, secret compartments, small wonders.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#C89D54',
          }}
        >
          <span>Wearable Curios • Pocket Ciphers • Home Relics • Custom Kits</span>
          <span>Demo Store</span>
        </div>
      </div>
    ),
    size,
  );
}
