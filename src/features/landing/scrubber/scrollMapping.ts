import {
  FRAME_COUNT,
  HOLD_VH,
  STOP_CONFIGS,
  STOPS,
  TRANSITION_VH,
  type FocalPoint,
} from '../config';

export const TOTAL_SCROLL_VH =
  STOPS.length * HOLD_VH + (STOPS.length - 1) * TRANSITION_VH; // 6*60 + 5*90 = 810vh

export const TRACK_HEIGHT_VH = TOTAL_SCROLL_VH + 100; // +100vh pinned viewport

export interface ScrollFrameState {
  frame: number;
  exactFrame: number;
  activeStop: number | null;
  isTransitioning: boolean;
  focal: FocalPoint;
  vhPos: number;
}

const STEP_VH = HOLD_VH + TRANSITION_VH; // 150vh per stop+transition pair

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Pure function mapping scroll progress [0..1] to exact frame index, sub-frame float,
 * activeStop, transition status, and interpolated canvas focal point.
 */
export function mapProgressToScrollState(progress: number): ScrollFrameState {
  const p = clamp01(progress);
  const vhPos = p * TOTAL_SCROLL_VH;

  for (let i = 0; i < STOPS.length; i++) {
    const holdStart = i * STEP_VH;
    const holdEnd = holdStart + HOLD_VH;

    if (vhPos <= holdEnd || i === STOPS.length - 1) {
      return {
        frame: STOPS[i],
        exactFrame: STOPS[i],
        activeStop: i,
        isTransitioning: false,
        focal: STOP_CONFIGS[i].focal,
        vhPos,
      };
    }

    const nextHoldStart = holdEnd + TRANSITION_VH;
    if (vhPos < nextHoldStart) {
      const t = (vhPos - holdEnd) / TRANSITION_VH;
      const exactFrame = Math.max(
        1,
        Math.min(FRAME_COUNT, lerp(STOPS[i], STOPS[i + 1], t)),
      );
      const frame = Math.round(exactFrame);
      const fromFocal = STOP_CONFIGS[i].focal;
      const toFocal = STOP_CONFIGS[i + 1].focal;

      return {
        frame,
        exactFrame,
        activeStop: null,
        isTransitioning: true,
        focal: {
          x: lerp(fromFocal.x, toFocal.x, t),
          y: lerp(fromFocal.y, toFocal.y, t),
        },
        vhPos,
      };
    }
  }

  const last = STOPS[STOPS.length - 1];
  return {
    frame: last,
    exactFrame: last,
    activeStop: STOPS.length - 1,
    isTransitioning: false,
    focal: STOP_CONFIGS[STOPS.length - 1].focal,
    vhPos: TOTAL_SCROLL_VH,
  };
}

/**
 * Returns the clean landing progress for a given stop index [0..5].
 * Stop 0 snaps to 0 (top), Stop 5 snaps to 1 (bottom), middle stops land at hold center.
 */
export function getStopTargetProgress(stopIndex: number): number {
  const clamped = Math.max(0, Math.min(STOPS.length - 1, stopIndex));
  if (clamped === 0) return 0;
  if (clamped === STOPS.length - 1) return 1;
  const centerVh = clamped * STEP_VH + HOLD_VH / 2;
  return centerVh / TOTAL_SCROLL_VH;
}

/**
 * Returns the nearest stop index [0..5] for any scroll progress [0..1].
 */
export function getNearestStopIndex(progress: number): number {
  const state = mapProgressToScrollState(progress);
  if (state.activeStop !== null) return state.activeStop;
  const pairIndex = Math.floor(state.vhPos / STEP_VH);
  const transitionStart = pairIndex * STEP_VH + HOLD_VH;
  const offsetInTransition = state.vhPos - transitionStart;
  return offsetInTransition < TRANSITION_VH / 2 ? pairIndex : pairIndex + 1;
}

/**
 * If progress is inside a transition, returns the progress of the nearest stop
 * (with optional directional bias so gentle scroll flicks advance naturally);
 * if already resting on a hold, returns null (no snap needed).
 */
export function getSnapTargetProgress(
  progress: number,
  direction: -1 | 0 | 1 = 0,
): number | null {
  const state = mapProgressToScrollState(progress);
  if (!state.isTransitioning) return null;

  const pairIndex = Math.floor(state.vhPos / STEP_VH);
  const transitionStart = pairIndex * STEP_VH + HOLD_VH;
  const offsetInTransition = state.vhPos - transitionStart;
  const threshold =
    direction > 0
      ? TRANSITION_VH * 0.22
      : direction < 0
        ? TRANSITION_VH * 0.78
        : TRANSITION_VH * 0.5;
  const targetStop = offsetInTransition < threshold ? pairIndex : pairIndex + 1;

  return getStopTargetProgress(targetStop);
}
