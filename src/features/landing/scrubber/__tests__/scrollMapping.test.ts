import { describe, expect, it } from 'vitest';
import { STOPS } from '../../config';
import {
  getNearestStopIndex,
  getSnapTargetProgress,
  getStopTargetProgress,
  mapProgressToScrollState,
  TOTAL_SCROLL_VH,
} from '../scrollMapping';

describe('scrollMapping', () => {
  it('holds exact stop frames with activeStop set and never shows copy mid-transition', () => {
    // Stop 1 hold: [0..60vh]
    const stop1Start = mapProgressToScrollState(0);
    expect(stop1Start.frame).toBe(STOPS[0]);
    expect(stop1Start.activeStop).toBe(0);
    expect(stop1Start.isTransitioning).toBe(false);

    const stop1End = mapProgressToScrollState(60 / TOTAL_SCROLL_VH);
    expect(stop1End.frame).toBe(STOPS[0]);
    expect(stop1End.activeStop).toBe(0);
    expect(stop1End.isTransitioning).toBe(false);

    // Mid-transition 1->2: 105vh (midpoint of [60..150])
    const mid12 = mapProgressToScrollState(105 / TOTAL_SCROLL_VH);
    expect(mid12.activeStop).toBeNull();
    expect(mid12.isTransitioning).toBe(true);
    expect(mid12.frame).toBeGreaterThan(STOPS[0]);
    expect(mid12.frame).toBeLessThan(STOPS[1]);
    expect(mid12.exactFrame).toBeCloseTo((STOPS[0] + STOPS[1]) / 2, 3);

    // Stop 6 end: 1.0
    const stop6 = mapProgressToScrollState(1);
    expect(stop6.frame).toBe(STOPS[5]);
    expect(stop6.activeStop).toBe(5);
    expect(stop6.isTransitioning).toBe(false);
  });

  it('interpolates frames linearly backwards and forwards between stops', () => {
    const a = mapProgressToScrollState(240 / TOTAL_SCROLL_VH).frame; // inside 2->3
    const b = mapProgressToScrollState(270 / TOTAL_SCROLL_VH).frame;
    expect(b).toBeGreaterThan(a);

    const back = mapProgressToScrollState(240 / TOTAL_SCROLL_VH).frame;
    expect(back).toBe(a);
  });

  it('returns null snap target during holds and nearest stop during transitions', () => {
    // Inside Stop 2 hold [150..210vh]
    expect(getSnapTargetProgress(180 / TOTAL_SCROLL_VH)).toBeNull();

    // Early inside transition 2->3 [210..300vh], closer to Stop 2 (index 1)
    expect(getSnapTargetProgress(230 / TOTAL_SCROLL_VH)).toBeCloseTo(
      getStopTargetProgress(1),
      5,
    );

    // Late inside transition 2->3 [210..300vh], closer to Stop 3 (index 2)
    expect(getSnapTargetProgress(280 / TOTAL_SCROLL_VH)).toBeCloseTo(
      getStopTargetProgress(2),
      5,
    );

    // Directional bias: gentle forward flick (35% into 2->3) snaps forward to Stop 3
    expect(getSnapTargetProgress(242 / TOTAL_SCROLL_VH, 1)).toBeCloseTo(
      getStopTargetProgress(2),
      5,
    );

    // Directional bias: gentle backward flick (65% into 2->3) snaps back to Stop 2
    expect(getSnapTargetProgress(268 / TOTAL_SCROLL_VH, -1)).toBeCloseTo(
      getStopTargetProgress(1),
      5,
    );
  });

  it('resolves nearest stop index across holds and transitions', () => {
    expect(getNearestStopIndex(0)).toBe(0);
    expect(getNearestStopIndex(180 / TOTAL_SCROLL_VH)).toBe(1);
    expect(getNearestStopIndex(230 / TOTAL_SCROLL_VH)).toBe(1);
    expect(getNearestStopIndex(280 / TOTAL_SCROLL_VH)).toBe(2);
    expect(getNearestStopIndex(1)).toBe(5);
  });

  it('interpolates focal points between stop 4 (right) and stop 5 (left)', () => {
    const stop4 = mapProgressToScrollState(480 / TOTAL_SCROLL_VH);
    const mid45 = mapProgressToScrollState(555 / TOTAL_SCROLL_VH);
    const stop5 = mapProgressToScrollState(630 / TOTAL_SCROLL_VH);

    expect(stop4.focal.x).toBeGreaterThan(0.6);
    expect(stop5.focal.x).toBeLessThan(0.4);
    expect(mid45.focal.x).toBeCloseTo((stop4.focal.x + stop5.focal.x) / 2, 3);
  });
});
