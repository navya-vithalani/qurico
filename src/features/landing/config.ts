export interface FocalPoint {
  x: number;
  y: number;
}

export interface StopConfig {
  index: number;
  frame: number;
  focal: FocalPoint;
  textTone: 'light' | 'dark';
  label: string;
}

export const FRAME_COUNT = 242;

export const STOPS = [1, 49, 97, 145, 194, 242] as const;

export const HOLD_VH = 60;
export const TRANSITION_VH = 90;

export const STOP_CONFIGS: readonly StopConfig[] = [
  {
    index: 0,
    frame: STOPS[0],
    focal: { x: 0.5, y: 0.5 },
    textTone: 'light',
    label: 'Opening',
  },
  {
    index: 1,
    frame: STOPS[1],
    focal: { x: 0.5, y: 0.5 },
    textTone: 'light',
    label: 'Curious by nature',
  },
  {
    index: 2,
    frame: STOPS[2],
    focal: { x: 0.5, y: 0.48 },
    textTone: 'light',
    label: 'Wear a secret',
  },
  {
    index: 3,
    frame: STOPS[3],
    focal: { x: 0.66, y: 0.48 },
    textTone: 'light',
    label: 'Pocket ciphers',
  },
  {
    index: 4,
    frame: STOPS[4],
    focal: { x: 0.34, y: 0.5 },
    textTone: 'light',
    label: 'Home relics',
  },
  {
    index: 5,
    frame: STOPS[5],
    focal: { x: 0.5, y: 0.58 },
    textTone: 'light',
    label: 'Stay curious',
  },
] as const;

export function getFrameUrl(frameNumber: number): string {
  const clamped = Math.max(1, Math.min(FRAME_COUNT, Math.round(frameNumber)));
  const padded = String(clamped).padStart(4, '0');
  return `/frames/frame_${padded}.webp`;
}
