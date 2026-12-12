'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import {
  getSnapTargetProgress,
  getStopTargetProgress,
  mapProgressToScrollState,
  type ScrollFrameState,
} from './scrollMapping';

gsap.registerPlugin(ScrollTrigger);

export interface UseScrollFramesOptions {
  trackRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  onFrameChange?: (frame: number) => void;
}

export function useScrollFrames({
  trackRef,
  enabled,
  onFrameChange,
}: UseScrollFramesOptions) {
  const [state, setState] = useState<ScrollFrameState>(() =>
    mapProgressToScrollState(0),
  );
  const progressRef = useRef(0);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapTweenRef = useRef<gsap.core.Tween | null>(null);
  const onFrameChangeRef = useRef(onFrameChange);

  useEffect(() => {
    onFrameChangeRef.current = onFrameChange;
  }, [onFrameChange]);

  const cancelSnap = useCallback(() => {
    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
    if (snapTweenRef.current) {
      snapTweenRef.current.kill();
      snapTweenRef.current = null;
    }
  }, []);

  const scrollToStop = useCallback(
    (stopIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      cancelSnap();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetY = getStopTargetProgress(stopIndex) * maxScroll;
      const proxy = { y: window.scrollY };
      snapTweenRef.current = gsap.to(proxy, {
        y: targetY,
        duration: 0.55,
        ease: 'power2.out',
        onUpdate: () => window.scrollTo(0, proxy.y),
        onComplete: () => {
          snapTweenRef.current = null;
        },
      });
    },
    [cancelSnap, trackRef],
  );

  useEffect(() => {
    if (!enabled) return;
    const track = trackRef.current;
    if (!track) return;

    const scheduleSnap = () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      snapTimerRef.current = setTimeout(() => {
        const targetProgress = getSnapTargetProgress(progressRef.current);
        if (targetProgress === null) return;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = targetProgress * maxScroll;
        const proxy = { y: window.scrollY };
        snapTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: 0.45,
          ease: 'power2.out',
          onUpdate: () => window.scrollTo(0, proxy.y),
          onComplete: () => {
            snapTweenRef.current = null;
          },
        });
      }, 150);
    };

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const next = mapProgressToScrollState(self.progress);
        setState(next);
        onFrameChangeRef.current?.(next.frame);
        if (!snapTweenRef.current) {
          scheduleSnap();
        }
      },
    });

    const handleUserInput = () => cancelSnap();
    window.addEventListener('wheel', handleUserInput, { passive: true });
    window.addEventListener('touchstart', handleUserInput, { passive: true });
    window.addEventListener('pointerdown', handleUserInput, { passive: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        cancelSnap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelSnap();
      trigger.kill();
      window.removeEventListener('wheel', handleUserInput);
      window.removeEventListener('touchstart', handleUserInput);
      window.removeEventListener('pointerdown', handleUserInput);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, trackRef, cancelSnap]);

  return {
    ...state,
    scrollToStop,
  };
}
