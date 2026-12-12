'use client';

import { useEffect, useRef, type RefObject } from 'react';
import type { FrameCache, FrameDrawable } from './frameCache';
import { mapProgressToScrollState } from './scrollMapping';

export interface FrameCanvasProps {
  cache: FrameCache;
  /** Mutable progress [0..1] smoothed continuously without triggering React re-renders. */
  smoothProgressRef: RefObject<number>;
  /** Incremented whenever an async frame decode completes. */
  decodeVersion: number;
  onFrame1Drawn?: () => void;
}

function getDrawableSize(drawable: FrameDrawable): { width: number; height: number } {
  if (typeof HTMLImageElement !== 'undefined' && drawable instanceof HTMLImageElement) {
    return {
      width: drawable.naturalWidth || drawable.width,
      height: drawable.naturalHeight || drawable.height,
    };
  }
  return {
    width: drawable.width,
    height: drawable.height,
  };
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  drawable: FrameDrawable,
  targetW: number,
  targetH: number,
  fx: number,
  fy: number,
) {
  const { width: imgW, height: imgH } = getDrawableSize(drawable);
  if (imgW === 0 || imgH === 0) return;

  const scale = Math.max(targetW / imgW, targetH / imgH);
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const offsetX = (targetW - drawW) * fx;
  const offsetY = (targetH - drawH) * fy;

  ctx.drawImage(drawable, offsetX, offsetY, drawW, drawH);
}

export function FrameCanvas({
  cache,
  smoothProgressRef,
  decodeVersion,
  onFrame1Drawn,
}: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawnRef = useRef<{
    exactFrame: number;
    fx: number;
    fy: number;
    w: number;
    h: number;
    decodeVersion: number;
  } | null>(null);
  const frame1ReportedRef = useRef(false);
  const decodeVersionRef = useRef(decodeVersion);
  const onFrame1DrawnRef = useRef(onFrame1Drawn);

  useEffect(() => {
    decodeVersionRef.current = decodeVersion;
  }, [decodeVersion]);

  useEffect(() => {
    onFrame1DrawnRef.current = onFrame1Drawn;
  }, [onFrame1Drawn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId = 0;

    const renderTick = () => {
      rafId = requestAnimationFrame(renderTick);

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const state = mapProgressToScrollState(smoothProgressRef.current);
      const dv = decodeVersionRef.current;
      const prev = lastDrawnRef.current;

      if (
        prev &&
        Math.abs(prev.exactFrame - state.exactFrame) < 0.002 &&
        Math.abs(prev.fx - state.focal.x) < 0.0005 &&
        Math.abs(prev.fy - state.focal.y) < 0.0005 &&
        prev.w === targetW &&
        prev.h === targetH &&
        prev.decodeVersion === dv
      ) {
        return;
      }

      const floorFrame = Math.floor(state.exactFrame);
      const ceilFrame = Math.ceil(state.exactFrame);
      const frac = state.exactFrame - floorFrame;

      const base =
        cache.getExactDrawable(floorFrame) ?? cache.getBestDrawable(state.frame)?.drawable;
      if (!base) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, targetW, targetH);
      ctx.globalAlpha = 1;
      drawCover(ctx, base, targetW, targetH, state.focal.x, state.focal.y);

      // Blend adjacent frame for fluid sub-frame motion when scrolling slowly.
      if (ceilFrame !== floorFrame && frac > 0.02 && frac < 0.98) {
        const nextDrawable = cache.getExactDrawable(ceilFrame);
        if (nextDrawable) {
          ctx.globalAlpha = frac;
          drawCover(
            ctx,
            nextDrawable,
            targetW,
            targetH,
            state.focal.x,
            state.focal.y,
          );
          ctx.globalAlpha = 1;
        }
      }

      lastDrawnRef.current = {
        exactFrame: state.exactFrame,
        fx: state.focal.x,
        fy: state.focal.y,
        w: targetW,
        h: targetH,
        decodeVersion: dv,
      };

      if (floorFrame === 1 && !frame1ReportedRef.current) {
        frame1ReportedRef.current = true;
        onFrame1DrawnRef.current?.();
      }
    };

    rafId = requestAnimationFrame(renderTick);
    return () => cancelAnimationFrame(rafId);
  }, [cache, smoothProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full bg-iris"
    />
  );
}
