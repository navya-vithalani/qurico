'use client';

import Image from 'next/image';
import { useState } from 'react';
import { BrandMark, Button } from '@/components/ui';

export interface WelcomeScreenProps {
  onStartVideo: () => void;
  onSkipToSite: () => void;
}

const PAPER_GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E\")";

export function WelcomeScreen({
  onStartVideo,
  onSkipToSite,
}: WelcomeScreenProps) {
  const [posterSrc, setPosterSrc] = useState('/video/qurico-ad-poster.webp');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to qurico"
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-iris"
    >
      {/* Ad's first frame behind frosted overlay */}
      <Image
        src={posterSrc}
        alt=""
        fill
        priority
        onError={() => {
          if (posterSrc !== '/frames/frame_0001.webp') {
            setPosterSrc('/frames/frame_0001.webp');
          }
        }}
        className="object-cover"
      />

      {/* DESIGN.md: frosted glass (blur 18px, parchment at 55%) with faint paper grain */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-parchment/55 backdrop-blur-[18px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: PAPER_GRAIN_SVG }}
      />

      {/* Centred welcome card */}
      <div className="relative z-10 mx-4 flex max-w-lg flex-col items-center rounded-[12px] border border-iris/10 bg-parchment/65 px-8 py-10 text-center shadow-card backdrop-blur-md">
        <BrandMark variant="lockup" tone="iris" height={58} />

        <h1 className="mt-6 text-[32px] font-semibold leading-tight text-iris md:text-[40px]">
          Welcome to qurico
        </h1>

        <p className="mt-3 max-w-sm text-base text-ink/85">
          Little objects with secrets. Come find yours.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" onClick={onStartVideo}>
            Start the experience
          </Button>
          <Button variant="secondary" onClick={onSkipToSite}>
            Skip to website
          </Button>
        </div>
      </div>
    </div>
  );
}
