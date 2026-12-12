'use client';

import { Button } from '@/components/ui';
import { LANDING_REVIEWS } from '@/data/reviews';
import { ReviewStrip } from './ReviewStrip';
import { StopReveal } from './StopReveal';

export function Stop5PuzzleBox() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-end">
      <div className="pointer-events-auto flex h-full w-full items-center justify-end bg-gradient-to-l from-ink/85 via-ink/50 to-transparent px-8 md:px-14 lg:px-16">
        <div className="w-full max-w-[560px]">
          <StopReveal delayMs={0}>
            <h2 className="text-[38px] font-semibold leading-[1.06] tracking-tight text-parchment lg:text-[54px]">
              Nine lives. One way in.
            </h2>
          </StopReveal>
          <StopReveal delayMs={80}>
            <p className="mt-3 text-base text-parchment/90 md:text-lg">
              Walnut, brass and a wax-sealed drawer for your riddle.
            </p>
          </StopReveal>
          <StopReveal delayMs={160}>
            <div className="mt-5">
              <ReviewStrip reviews={LANDING_REVIEWS} />
            </div>
          </StopReveal>
          <StopReveal delayMs={240}>
            <div className="mt-5">
              <Button href="/store?category=relic" variant="brass">
                Explore home relics
              </Button>
            </div>
          </StopReveal>
        </div>
      </div>
    </div>
  );
}
