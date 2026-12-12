'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { FRAME_COUNT, getFrameUrl, STOPS } from '../config';
import { FrameCache } from './frameCache';

const MAX_CONCURRENT = 6;

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function detectLowBandwidth(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike })
    .connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g';
}

const emptySubscribe = () => () => {};

/**
 * Builds the prioritised load order from TRD.md:
 * 1. Frames 1–25
 * 2. The 6 stop frames
 * 3. Every 8th, then 4th, then 2nd, then remaining frames
 */
function buildInitialQueue(lowBandwidth: boolean): number[] {
  const seen = new Set<number>();
  const queue: number[] = [];

  const push = (frame: number) => {
    if (frame < 1 || frame > FRAME_COUNT || seen.has(frame)) return;
    seen.add(frame);
    queue.push(frame);
  };

  if (lowBandwidth) {
    for (const stop of STOPS) push(stop);
    return queue;
  }

  for (let f = 1; f <= 25; f++) push(f);
  for (const stop of STOPS) push(stop);
  for (const step of [8, 4, 2, 1]) {
    for (let f = 1; f <= FRAME_COUNT; f += step) push(f);
  }

  return queue;
}

export interface FrameLoaderHandle {
  cache: FrameCache;
  decodeVersion: number;
  initialReady: boolean;
  lowBandwidth: boolean;
  boostAround: (frame: number) => void;
}

export function useFrameLoader(enabled: boolean): FrameLoaderHandle {
  const [cache] = useState<FrameCache>(() => new FrameCache());
  const [decodeVersion, setDecodeVersion] = useState(0);
  const [initialReady, setInitialReady] = useState(false);
  const lowBandwidth = useSyncExternalStore(
    emptySubscribe,
    detectLowBandwidth,
    () => false,
  );

  const currentFrameRef = useRef(1);
  const queueRef = useRef<number[]>([]);
  const queuedSetRef = useRef<Set<number>>(new Set());
  const activeCountRef = useRef(0);
  const startedRef = useRef(false);
  const readyCountRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const pumpQueue = useCallback(
    (signal: AbortSignal) => {
      const pumpNext = () => {
        while (
          activeCountRef.current < MAX_CONCURRENT &&
          queueRef.current.length > 0 &&
          !signal.aborted
        ) {
          const frame = queueRef.current.shift();
          if (frame === undefined) break;
          queuedSetRef.current.delete(frame);

          if (cache.hasBlob(frame)) {
            cache.updateWindow(currentFrameRef.current);
            continue;
          }

          activeCountRef.current += 1;
          fetch(getFrameUrl(frame), { signal })
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.blob();
            })
            .then((blob) => cache.storeBlob(frame, blob, currentFrameRef.current))
            .then(() => {
              readyCountRef.current += 1;
              const targetInitial = lowBandwidth ? STOPS.length : 25;
              if (readyCountRef.current >= targetInitial) {
                setInitialReady(true);
              }
            })
            .catch(() => {
              // Individual frame failures fall back to nearest loaded frame.
            })
            .finally(() => {
              activeCountRef.current -= 1;
              if (!signal.aborted) {
                pumpNext();
              }
            });
        }
      };

      pumpNext();
    },
    [cache, lowBandwidth],
  );

  useEffect(() => {
    if (!enabled) return;

    cache.setOnDecode(() => {
      setDecodeVersion((v) => v + 1);
    });

    if (!startedRef.current) {
      startedRef.current = true;
      const initial = buildInitialQueue(lowBandwidth);
      queueRef.current = initial;
      queuedSetRef.current = new Set(initial);
    }

    const controller = new AbortController();
    abortRef.current = controller;
    pumpQueue(controller.signal);

    return () => {
      controller.abort();
      abortRef.current = null;
    };
  }, [cache, enabled, lowBandwidth, pumpQueue]);

  useEffect(() => {
    return () => {
      cache.dispose();
    };
  }, [cache]);

  const boostAround = useCallback(
    (frame: number) => {
      currentFrameRef.current = frame;
      cache.updateWindow(frame);

      if (lowBandwidth) return;

      // Move frames near the current scroll position to the front of the queue.
      const priorityTargets: number[] = [];
      for (let d = 0; d <= 10; d++) {
        if (frame + d <= FRAME_COUNT) priorityTargets.push(frame + d);
        if (d > 0 && frame - d >= 1) priorityTargets.push(frame - d);
      }

      const toFront: number[] = [];
      for (const target of priorityTargets) {
        if (!cache.hasBlob(target) && queuedSetRef.current.has(target)) {
          toFront.push(target);
        }
      }

      if (toFront.length > 0) {
        const frontSet = new Set(toFront);
        queueRef.current = [
          ...toFront,
          ...queueRef.current.filter((item) => !frontSet.has(item)),
        ];
        if (abortRef.current && !abortRef.current.signal.aborted) {
          pumpQueue(abortRef.current.signal);
        }
      }
    },
    [cache, lowBandwidth, pumpQueue],
  );

  return {
    cache,
    decodeVersion,
    initialReady,
    lowBandwidth,
    boostAround,
  };
}
