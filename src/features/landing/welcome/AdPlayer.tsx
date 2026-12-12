'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui';

export interface AdPlayerProps {
  /** True once user pressed "Start the experience" or "Watch film" */
  active: boolean;
  /** True once underlying canvas has painted frame 1 */
  frame1Ready: boolean;
  /** Called when video ends, is skipped, or fails to play */
  onVideoFinish: () => void;
  /** Exposed video ref so parent can call play() synchronously inside click handler */
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export function AdPlayer({
  active,
  frame1Ready,
  onVideoFinish,
  videoRef,
}: AdPlayerProps) {
  const [cuttingToLanding, setCuttingToLanding] = useState(false);
  const finishedRef = useRef(false);

  const triggerCut = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const vid = videoRef.current;
    if (vid && !vid.paused) {
      vid.pause();
    }
    if (frame1Ready) {
      onVideoFinish();
      return;
    }
    setCuttingToLanding(true);
  }, [frame1Ready, onVideoFinish, videoRef]);

  // TRD: Keep the video visible until frame 1 is drawn, then remove it (no flash).
  useEffect(() => {
    if (!cuttingToLanding) return;
    if (frame1Ready) {
      onVideoFinish();
      return;
    }
    const timer = setTimeout(() => {
      onVideoFinish();
    }, 1500);
    return () => clearTimeout(timer);
  }, [cuttingToLanding, frame1Ready, onVideoFinish]);

  useEffect(() => {
    if (!active) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerCut();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active, triggerCut]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-iris ${
        active
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!active}
    >
      <video
        ref={videoRef}
        src="/video/qurico-ad.mp4"
        poster="/video/qurico-ad-poster.webp"
        playsInline
        preload="metadata"
        onPlay={() => {
          finishedRef.current = false;
          setCuttingToLanding(false);
        }}
        onEnded={triggerCut}
        onError={() => {
          if (active) triggerCut();
        }}
        className="h-full w-full object-cover"
      />

      {active ? (
        <div className="absolute top-6 right-6 z-10">
          <Button
            variant="brass"
            size="sm"
            onClick={triggerCut}
            aria-label="Skip promo film"
          >
            Skip
          </Button>
        </div>
      ) : null}
    </div>
  );
}
