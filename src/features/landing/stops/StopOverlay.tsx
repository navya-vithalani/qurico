'use client';

import { Button } from '@/components/ui';
import { STOP_CONFIGS } from '../config';
import { Stop2Logo } from './Stop2Logo';
import { Stop3Bracelet } from './Stop3Bracelet';
import { Stop4Hexagon } from './Stop4Hexagon';
import { Stop5PuzzleBox } from './Stop5PuzzleBox';
import { Stop6Finale } from './Stop6Finale';

export interface StopOverlayProps {
  activeStop: number | null;
  showStoreButton: boolean;
  onSelectStop?: (index: number) => void;
  onWatchFilm?: () => void;
}

export function StopOverlay({
  activeStop,
  showStoreButton,
  onSelectStop,
  onWatchFilm,
}: StopOverlayProps) {
  return (
    <>
      {/* PRD L5: A small "Store" button is visible from stop 2 onward; plus Watch film replay */}
      {showStoreButton ? (
        <div className="fixed top-6 right-6 z-30 flex items-center gap-2">
          {onWatchFilm ? (
            <button
              type="button"
              onClick={onWatchFilm}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-parchment/35 bg-ink/45 px-4 text-xs font-medium text-parchment backdrop-blur-md transition-colors hover:border-brass hover:bg-ink/70 cursor-pointer"
            >
              <span aria-hidden="true">▶</span>
              <span>Watch film</span>
            </button>
          ) : null}
          <Button href="/store" variant="brass" size="sm">
            Store
          </Button>
        </div>
      ) : null}

      {/* Subtle progress dots on left edge for orientation & quick stop navigation */}
      {onSelectStop ? (
        <nav
          aria-label="Story chapters"
          className="fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 flex-col gap-2.5 md:flex"
        >
          {STOP_CONFIGS.map((stop) => {
            const current = activeStop === stop.index;
            return (
              <button
                key={stop.index}
                type="button"
                aria-label={`Jump to ${stop.label}`}
                aria-current={current ? 'step' : undefined}
                onClick={() => onSelectStop(stop.index)}
                className={`h-2.5 w-2.5 rounded-full border transition-all duration-150 cursor-pointer ${
                  current
                    ? 'scale-125 border-brass bg-brass'
                    : 'border-parchment/60 bg-ink/30 hover:border-brass hover:bg-brass/60'
                }`}
              />
            );
          })}
        </nav>
      ) : null}

      {/* PRD L4: Text appears only on stops, never during transitions (Stop 1 has no copy) */}
      {activeStop === 1 ? <Stop2Logo /> : null}
      {activeStop === 2 ? <Stop3Bracelet /> : null}
      {activeStop === 3 ? <Stop4Hexagon /> : null}
      {activeStop === 4 ? <Stop5PuzzleBox /> : null}
      {activeStop === 5 ? <Stop6Finale onWatchFilm={onWatchFilm} /> : null}
    </>
  );
}
