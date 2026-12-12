'use client';

import { BrandMark, Button } from '@/components/ui';
import { StopReveal } from './StopReveal';

export function Stop2Logo() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-between px-6 md:px-12 lg:px-16">
      {/* Left quarter: wordmark + tagline */}
      <div className="pointer-events-auto w-[28%] max-w-[300px]">
        <StopReveal delayMs={0}>
          <div className="rounded-[12px] bg-ink/35 p-4 backdrop-blur-xs">
            <BrandMark variant="wordmark" tone="gold" height={64} />
          </div>
        </StopReveal>
      </div>

      {/* Center ~44% left clear for brass cat pendant */}

      {/* Right quarter: headline, copy, CTA */}
      <div className="pointer-events-auto w-[30%] max-w-[340px] text-left">
        <div className="rounded-[12px] bg-ink/40 p-5 backdrop-blur-xs">
          <StopReveal delayMs={0}>
            <h2 className="text-[36px] font-semibold leading-[1.08] tracking-tight text-parchment xl:text-[48px]">
              Curious by nature.
            </h2>
          </StopReveal>
          <StopReveal delayMs={80}>
            <p className="mt-3 text-base text-parchment/90">
              Tactile trinkets, secret compartments, small wonders.
            </p>
          </StopReveal>
          <StopReveal delayMs={160}>
            <div className="mt-5">
              <Button href="/store" variant="brass">
                Visit the store
              </Button>
            </div>
          </StopReveal>
        </div>
      </div>
    </div>
  );
}
