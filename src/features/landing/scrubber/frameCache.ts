import { FRAME_COUNT, STOPS } from '../config';

export type FrameDrawable = ImageBitmap | HTMLImageElement;

const BITMAP_WINDOW_RADIUS = 15; // ~30 decoded bitmaps around current position
const PINNED_FRAMES = new Set<number>(STOPS);

function isImageBitmap(d: FrameDrawable): d is ImageBitmap {
  return typeof ImageBitmap !== 'undefined' && d instanceof ImageBitmap;
}

export class FrameCache {
  private blobs = new Map<number, Blob>();
  private bitmaps = new Map<number, FrameDrawable>();
  private decoding = new Set<number>();
  private onDecodeCallback?: (frame: number) => void;

  setOnDecode(cb: (frame: number) => void) {
    this.onDecodeCallback = cb;
  }

  hasBlob(frame: number): boolean {
    return this.blobs.has(frame);
  }

  hasBitmap(frame: number): boolean {
    return this.bitmaps.has(frame);
  }

  async storeBlob(frame: number, blob: Blob, centerFrame: number): Promise<void> {
    this.blobs.set(frame, blob);
    if (
      PINNED_FRAMES.has(frame) ||
      Math.abs(frame - centerFrame) <= BITMAP_WINDOW_RADIUS
    ) {
      await this.decodeFrame(frame, centerFrame);
    }
  }

  async decodeFrame(frame: number, centerFrame: number): Promise<FrameDrawable | null> {
    const existing = this.bitmaps.get(frame);
    if (existing) return existing;

    const blob = this.blobs.get(frame);
    if (!blob || this.decoding.has(frame)) return null;

    this.decoding.add(frame);
    try {
      let drawable: FrameDrawable;
      if (typeof createImageBitmap === 'function') {
        drawable = await createImageBitmap(blob);
      } else {
        drawable = await decodeBlobAsImage(blob);
      }
      this.bitmaps.set(frame, drawable);
      this.pruneBitmaps(centerFrame);
      this.onDecodeCallback?.(frame);
      return drawable;
    } catch {
      return null;
    } finally {
      this.decoding.delete(frame);
    }
  }

  /**
   * Ensures bitmaps around current position are decoded and releases distant ones.
   */
  updateWindow(centerFrame: number): void {
    const min = Math.max(1, centerFrame - BITMAP_WINDOW_RADIUS);
    const max = Math.min(FRAME_COUNT, centerFrame + BITMAP_WINDOW_RADIUS);

    for (let f = min; f <= max; f++) {
      if (this.blobs.has(f) && !this.bitmaps.has(f) && !this.decoding.has(f)) {
        void this.decodeFrame(f, centerFrame);
      }
    }
    this.pruneBitmaps(centerFrame);
  }

  private pruneBitmaps(centerFrame: number): void {
    for (const [frame, drawable] of this.bitmaps.entries()) {
      if (PINNED_FRAMES.has(frame)) continue;
      if (Math.abs(frame - centerFrame) > BITMAP_WINDOW_RADIUS + 4) {
        if (isImageBitmap(drawable)) {
          drawable.close();
        }
        this.bitmaps.delete(frame);
      }
    }
  }

  /**
   * Returns exact decoded frame if ready, without fallback search.
   */
  getExactDrawable(targetFrame: number): FrameDrawable | null {
    const exact = this.bitmaps.get(targetFrame);
    if (exact) return exact;
    if (this.blobs.has(targetFrame) && !this.decoding.has(targetFrame)) {
      void this.decodeFrame(targetFrame, targetFrame);
    }
    return null;
  }

  /**
   * Returns exact decoded frame if ready, otherwise nearest ready frame.
   */
  getBestDrawable(targetFrame: number): { frame: number; drawable: FrameDrawable } | null {
    const exact = this.bitmaps.get(targetFrame);
    if (exact) return { frame: targetFrame, drawable: exact };

    if (this.blobs.has(targetFrame) && !this.decoding.has(targetFrame)) {
      void this.decodeFrame(targetFrame, targetFrame);
    }

    for (let delta = 1; delta < FRAME_COUNT; delta++) {
      const prev = targetFrame - delta;
      if (prev >= 1) {
        const d = this.bitmaps.get(prev);
        if (d) return { frame: prev, drawable: d };
      }
      const next = targetFrame + delta;
      if (next <= FRAME_COUNT) {
        const d = this.bitmaps.get(next);
        if (d) return { frame: next, drawable: d };
      }
    }

    return null;
  }

  dispose(): void {
    for (const drawable of this.bitmaps.values()) {
      if (isImageBitmap(drawable)) {
        drawable.close();
      }
    }
    this.bitmaps.clear();
    this.blobs.clear();
    this.decoding.clear();
  }
}

function decodeBlobAsImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to decode frame blob'));
    };
    img.src = url;
  });
}
