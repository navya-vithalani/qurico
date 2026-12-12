'use client';

import { Button } from '@/components/ui';
import { Footer } from './Footer';
import { StopReveal } from './StopReveal';

export interface Stop6FinaleProps {
  onWatchFilm?: () => void;
}

export function Stop6Finale({ onWatchFilm }: Stop6FinaleProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between">
      {/* Top third: headline, supporting line, CTA */}
      <div className="pointer-events-auto bg-gradient-to-b from-ink/80 via-ink/40 to-transparent px-6 pt-12 pb-16 text-center md:pt-14">
        <div className="mx-auto max-w-2xl">
          <StopReveal delayMs={0}>
            <h2 className="text-[44px] font-semibold leading-[1.06] tracking-tight text-parchment md:text-[64px]">
              Stay curious.
            </h2>
          </StopReveal>
          <StopReveal delayMs={80}>
            <p className="mt-3 text-base text-parchment/90 md:text-lg">
              Your next small obsession is waiting.
            </p>
          </StopReveal>
          <StopReveal delayMs={160}>
            <div className="mt-6">
              <Button href="/store" variant="brass">
                Enter the qurico store
              </Button>
            </div>
          </StopReveal>
        </div>
      </div>

      {/* Bottom slim footer strip (<= 15% screen height) */}
      <Footer onWatchFilm={onWatchFilm} />
    </div>
  );
}
