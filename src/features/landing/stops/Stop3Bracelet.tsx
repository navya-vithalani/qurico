'use client';

import { Button } from '@/components/ui';
import { StopReveal } from './StopReveal';

export function Stop3Bracelet() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end">
      {/* Soft bottom scrim keeping the centered bracelet and scroll plate clear */}
      <div className="pointer-events-auto bg-gradient-to-t from-ink/90 via-ink/60 to-transparent px-6 pt-20 pb-8 text-center md:px-12 md:pb-10">
        <div className="mx-auto max-w-2xl">
          <StopReveal delayMs={0}>
            <h2 className="text-[40px] font-semibold leading-[1.08] tracking-tight text-parchment md:text-[56px]">
              Wear a secret.
            </h2>
          </StopReveal>
          <StopReveal delayMs={80}>
            <p className="mt-2 text-base text-parchment/90 md:text-lg">
              A brass barrel, a rolled note, your words.
            </p>
          </StopReveal>
          <StopReveal delayMs={160}>
            <div className="mt-5">
              <Button href="/store/product/keyhole-locket-bracelet" variant="brass">
                Engrave yours
              </Button>
            </div>
          </StopReveal>
        </div>
      </div>
    </div>
  );
}
