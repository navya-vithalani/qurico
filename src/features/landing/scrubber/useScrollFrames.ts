'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { HOLD_VH } from '../config';
import {
  getSnapTargetProgress,
  getStopTargetProgress,
  mapProgressToScrollState,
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
  const [activeStop, setActiveStop] = useState<number | null>(0);
  const [showStoreButton, setShowStoreButton] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastIntegerFrameRef = useRef(1);
  const activeStopRef = useRef<number | null>(0);
  const showStoreRef = useRef(false);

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
        duration: 0.75,
        ease: 'power3.out',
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
        const targetProgress = getSnapTargetProgress(targetProgressRef.current);
        if (targetProgress === null) return;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = targetProgress * maxScroll;
        const proxy = { y: window.scrollY };
        snapTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: () => window.scrollTo(0, proxy.y),
          onComplete: () => {
            snapTweenRef.current = null;
          },
        });
      }, 220);
    };

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
        if (!snapTweenRef.current) {
          scheduleSnap();
        }
      },
    });

    // Smoothly damp scroll progress at display refresh rate without React re-renders.
    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
      const factor = 1 - Math.exp(-10 * dt);
      const diff = targetProgressRef.current - smoothProgressRef.current;

      if (Math.abs(diff) > 0.0001) {
        smoothProgressRef.current += diff * factor;
      } else {
        smoothProgressRef.current = targetProgressRef.current;
      }

      const state = mapProgressToScrollState(smoothProgressRef.current);
      if (state.frame !== lastIntegerFrameRef.current) {
        lastIntegerFrameRef.current = state.frame;
        onFrameChangeRef.current?.(state.frame);
      }

      if (state.activeStop !== activeStopRef.current) {
        activeStopRef.current = state.activeStop;
        setActiveStop(state.activeStop);
      }

      const nextShowStore = state.vhPos >= HOLD_VH + 90;
      if (nextShowStore !== showStoreRef.current) {
        showStoreRef.current = nextShowStore;
        setShowStoreButton(nextShowStore);
      }
    };

    gsap.ticker.add(tick);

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
      gsap.ticker.remove(tick);
      trigger.kill();
      window.removeEventListener('wheel', handleUserInput);
      window.removeEventListener('touchstart', handleUserInput);
      window.removeEventListener('pointerdown', handleUserInput);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, trackRef, cancelSnap]);

  return {
    activeStop,
    showStoreButton,
    smoothProgressRef,
    scrollToStop,
  };
}
