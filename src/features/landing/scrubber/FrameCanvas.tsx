'use client';

import { useEffect, useRef } from 'react';
import type { FocalPoint } from '../config';
import type { FrameCache, FrameDrawable } from './frameCache';

export interface FrameCanvasProps {
  cache: FrameCache;
  targetFrame: number;
  focal: FocalPoint;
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

export function FrameCanvas({
  cache,
  targetFrame,
  focal,
  decodeVersion,
  onFrame1Drawn,
}: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastDrawnRef = useRef<{
    frame: number;
    fx: number;
    fy: number;
    w: number;
    h: number;
  } | null>(null);
  const frame1ReportedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scheduleDraw = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);

        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        const best = cache.getBestDrawable(targetFrame);
        if (!best) return;

        const prev = lastDrawnRef.current;
        if (
          prev &&
          prev.frame === best.frame &&
          prev.fx === focal.x &&
          prev.fy === focal.y &&
          prev.w === targetW &&
          prev.h === targetH
        ) {
          return;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const { width: imgW, height: imgH } = getDrawableSize(best.drawable);
        if (imgW === 0 || imgH === 0) return;

        const scale = Math.max(targetW / imgW, targetH / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const offsetX = (targetW - drawW) * focal.x;
        const offsetY = (targetH - drawH) * focal.y;

        ctx.clearRect(0, 0, targetW, targetH);
        ctx.drawImage(best.drawable, offsetX, offsetY, drawW, drawH);

        lastDrawnRef.current = {
          frame: best.frame,
          fx: focal.x,
          fy: focal.y,
          w: targetW,
          h: targetH,
        };

        if (best.frame === 1 && !frame1ReportedRef.current) {
          frame1ReportedRef.current = true;
          onFrame1Drawn?.();
        }
      });
    };

    scheduleDraw();

    const handleResize = () => scheduleDraw();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [cache, targetFrame, focal.x, focal.y, decodeVersion, onFrame1Drawn]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block bg-iris"
    />
  );
}
