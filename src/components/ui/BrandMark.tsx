import Image from 'next/image';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/seo';

export interface BrandMarkProps {
  /** 'lockup' = crest + wordmark + tagline; 'wordmark' = wordmark + tagline; 'crest' = cat medallion only */
  variant?: 'lockup' | 'wordmark' | 'crest';
  /** 'gold' for dark backgrounds (landing/footer/drawer dark); 'iris' for light parchment backgrounds */
  tone?: 'gold' | 'iris';
  className?: string;
  height?: number;
}

const ASSET_MAP = {
  lockup: {
    gold: { src: '/brand/logo-wordmark.png', width: 960, height: 416 },
    iris: { src: '/brand/logo-wordmark-iris.png', width: 960, height: 416 },
  },
  wordmark: {
    gold: { src: '/brand/wordmark.png', width: 800, height: 306 },
    iris: { src: '/brand/wordmark-iris.png', width: 800, height: 306 },
  },
  crest: {
    gold: { src: '/brand/logo.png', width: 464, height: 512 },
    iris: { src: '/brand/logo-iris.png', width: 464, height: 512 },
  },
} as const;

export function BrandMark({
  variant = 'lockup',
  tone = 'iris',
  className = '',
  height = 44,
}: BrandMarkProps) {
  const asset = ASSET_MAP[variant][tone];
  const width = Math.round((asset.width / asset.height) * height);

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <Image
        src={asset.src}
        alt={`${SITE_NAME} — ${SITE_TAGLINE}`}
        width={width}
        height={height}
        priority
        className="block h-auto object-contain"
        style={{ height: `${height}px`, width: 'auto' }}
      />
    </span>
  );
}
