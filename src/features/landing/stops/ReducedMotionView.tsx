'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getFrameUrl, STOP_CONFIGS } from '../config';
import { StopOverlay } from './StopOverlay';

export interface ReducedMotionViewProps {
  isLandingActive?: boolean;
  onFirstFrameReady?: () => void;
  onWatchFilm?: () => void;
}

/**
 * PRD L7 & TRD low-bandwidth mode:
 * Renders the 6 stop stills with opacity crossfades and no scroll snapping.
 */
export function ReducedMotionView({
  isLandingActive = true,
  onFirstFrameReady,
  onWatchFilm,
}: ReducedMotionViewProps) {
  const [activeStop, setActiveStop] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const readyReportedRef = useRef(false);

  useEffect(() => {
    const updateStopFromScroll = () => {
      const vh = window.innerHeight || 1;
      const idx = Math.max(
        0,
        Math.min(STOP_CONFIGS.length - 1, Math.round(window.scrollY / vh)),
      );
      setActiveStop(idx);
    };

    updateStopFromScroll();
    window.addEventListener('scroll', updateStopFromScroll, { passive: true });
    window.addEventListener('resize', updateStopFromScroll);
    return () => {
      window.removeEventListener('scroll', updateStopFromScroll);
      window.removeEventListener('resize', updateStopFromScroll);
    };
  }, []);

  const handleSelectStop = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(STOP_CONFIGS.length - 1, index));
    const vh = window.innerHeight || 1;
    window.scrollTo({ top: clamped * vh, behavior: 'auto' });
    setActiveStop(clamped);
  }, []);

  useEffect(() => {
    if (!isLandingActive) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        handleSelectStop(activeStop + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        handleSelectStop(activeStop - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLandingActive, activeStop, handleSelectStop]);

  return (
    <div
      ref={trackRef}
      style={{ height: `${STOP_CONFIGS.length * 100}vh` }}
      className="relative bg-iris"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-iris">
        {STOP_CONFIGS.map((stop) => {
          const isVisible = stop.index === activeStop;
          return (
            <div
              key={stop.frame}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={getFrameUrl(stop.frame)}
                alt=""
                fill
                priority={stop.index === 0}
                onLoad={() => {
                  if (stop.index === 0 && !readyReportedRef.current) {
                    readyReportedRef.current = true;
                    onFirstFrameReady?.();
                  }
                }}
                style={{
                  objectPosition: `${stop.focal.x * 100}% ${stop.focal.y * 100}%`,
                }}
                className="object-cover"
              />
            </div>
          );
        })}

        <StopOverlay
          activeStop={activeStop}
          showStoreButton={activeStop >= 1}
          onSelectStop={handleSelectStop}
          onWatchFilm={onWatchFilm}
        />
      </div>
    </div>
  );
}
