'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { HOLD_VH, STOPS } from '../config';
import {
  getNearestStopIndex,
  getSnapTargetProgress,
  getStopTargetProgress,
  mapProgressToScrollState,
} from './scrollMapping';

gsap.registerPlugin(ScrollTrigger);

export interface UseScrollFramesOptions {
  trackRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  isLandingActive?: boolean;
  onFrameChange?: (frame: number) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function useScrollFrames({
  trackRef,
  enabled,
  isLandingActive = true,
  onFrameChange,
}: UseScrollFramesOptions) {
  const [activeStop, setActiveStop] = useState<number | null>(0);
  const [showStoreButton, setShowStoreButton] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastIntegerFrameRef = useRef(1);
  const activeStopRef = useRef<number | null>(0);
  const showStoreRef = useRef(false);
  const lastDirectionRef = useRef<-1 | 0 | 1>(0);
  const isProgrammaticGlideRef = useRef(false);
  const navTargetStopRef = useRef<number | null>(null);

  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapTweenRef = useRef<gsap.core.Tween | null>(null);
  const onFrameChangeRef = useRef(onFrameChange);
  const isLandingActiveRef = useRef(isLandingActive);

  useEffect(() => {
    onFrameChangeRef.current = onFrameChange;
  }, [onFrameChange]);

  useEffect(() => {
    isLandingActiveRef.current = isLandingActive;
  }, [isLandingActive]);

  const cancelSnap = useCallback(() => {
    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
    if (snapTweenRef.current) {
      snapTweenRef.current.kill();
      snapTweenRef.current = null;
    }
    isProgrammaticGlideRef.current = false;
    navTargetStopRef.current = null;
  }, []);

  const scrollToStop = useCallback(
    (stopIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clampedStop = Math.max(0, Math.min(STOPS.length - 1, stopIndex));
      cancelSnap();

      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetProgress = getStopTargetProgress(clampedStop);
      const targetY = targetProgress * maxScroll;
      const stopSpan = Math.max(
        1,
        Math.abs(targetProgress - smoothProgressRef.current) * (STOPS.length - 1),
      );
      // Unhurried ~3.2s per stop so transitions are smooth and easy to follow.
      const duration = Math.max(2.6, stopSpan * 3.2);

      isProgrammaticGlideRef.current = true;
      navTargetStopRef.current = clampedStop;
      const proxy = { y: window.scrollY };
      snapTweenRef.current = gsap.to(proxy, {
        y: targetY,
        duration,
        ease: 'power1.inOut',
        onUpdate: () => window.scrollTo(0, proxy.y),
        onComplete: () => {
          snapTweenRef.current = null;
          isProgrammaticGlideRef.current = false;
          navTargetStopRef.current = null;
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
        if (isProgrammaticGlideRef.current) return;
        const targetProgress = getSnapTargetProgress(
          targetProgressRef.current,
          lastDirectionRef.current,
        );
        if (targetProgress === null) return;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = targetProgress * maxScroll;
        const proxy = { y: window.scrollY };
        isProgrammaticGlideRef.current = true;
        snapTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: 1.2,
          ease: 'power2.out',
          onUpdate: () => window.scrollTo(0, proxy.y),
          onComplete: () => {
            snapTweenRef.current = null;
            isProgrammaticGlideRef.current = false;
          },
        });
      }, 110);
    };

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const delta = self.progress - targetProgressRef.current;
        if (Math.abs(delta) > 0.0005) {
          lastDirectionRef.current = delta > 0 ? 1 : -1;
        }
        targetProgressRef.current = self.progress;
        if (!isProgrammaticGlideRef.current) {
          scheduleSnap();
        }
      },
    });

    // Gentle low-pass damping slows rapid wheel bursts into a continuous glide.
    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
      const rate = isProgrammaticGlideRef.current ? 9 : 4.5;
      const factor = 1 - Math.exp(-rate * dt);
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
        !isLandingActiveRef.current ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isEditableTarget(event.target)
      ) {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const baseStop =
          navTargetStopRef.current ??
          getNearestStopIndex(targetProgressRef.current);
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const nextStop = Math.max(
          0,
          Math.min(STOPS.length - 1, baseStop + delta),
        );
        if (nextStop !== baseStop) {
          scrollToStop(nextStop);
        }
        return;
      }

      if (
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
  }, [enabled, trackRef, cancelSnap, scrollToStop]);

  return {
    activeStop,
    showStoreButton,
    smoothProgressRef,
    scrollToStop,
  };
}
