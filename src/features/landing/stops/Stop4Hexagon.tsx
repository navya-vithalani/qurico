'use client';

import { Button } from '@/components/ui';
import { StopReveal } from './StopReveal';

export function Stop4Hexagon() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex items-center">
      <div className="pointer-events-auto flex h-full w-full items-center bg-gradient-to-r from-ink/85 via-ink/45 to-transparent px-8 md:px-16">
        <div className="max-w-[540px]">
          <StopReveal delayMs={0}>
            <h2 className="text-[40px] font-semibold leading-[1.06] tracking-tight text-parchment lg:text-[60px]">
              A maze for restless fingers.
            </h2>
          </StopReveal>
          <StopReveal delayMs={80}>
            <p className="mt-4 max-w-md text-base text-parchment/90 md:text-lg">
              Tilt, listen for the click, find the hidden compartment.
            </p>
          </StopReveal>
          <StopReveal delayMs={160}>
            <div className="mt-6">
              <Button href="/store?category=cipher" variant="brass">
                Shop pocket ciphers
              </Button>
            </div>
          </StopReveal>
        </div>
      </div>
    </div>
  );
}
