import { act, renderHook } from '@testing-library/react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { useStuckOnScroll } from './useStuckOnScroll';

const TOP = 200;
const REST = 120;
const COMPACT = 48;
const FRAME_MS = 16;
const SCROLLED = 8;

const layoutOf = (y: number, height: number): LayoutChangeEvent => ({ nativeEvent: { layout: { x: 0, y, width: 0, height } } }) as LayoutChangeEvent;
const scrollTo = (y: number): NativeSyntheticEvent<NativeScrollEvent> => ({ nativeEvent: { contentOffset: { x: 0, y } } }) as NativeSyntheticEvent<NativeScrollEvent>;
const SLOW_STEPS = 110;
const slowly = (direction: number): number[] => Array.from({ length: SLOW_STEPS }, () => direction);

function stuckFramesOf(start: number, steps: readonly number[]): boolean[] {
  const { result } = renderHook(() => useStuckOnScroll(24));
  act(() => { result.current.onLayout(layoutOf(TOP, 0)); result.current.onStripLayout(layoutOf(0, REST)); });
  let flow = REST;
  let offset = start;
  return steps.map((step) => {
    offset += step;
    act(() => result.current.onScroll(scrollTo(offset)));
    act(() => result.current.onStripLayout(layoutOf(0, result.current.stuck ? COMPACT : REST)));
    const next = (result.current.stuck ? COMPACT : REST) + result.current.reserve;
    offset += next - flow;
    flow = next;
    act(() => result.current.onScroll(scrollTo(offset)));
    act(() => { jest.advanceTimersByTime(FRAME_MS); });
    return result.current.stuck;
  });
}

const togglesOf = (frames: readonly boolean[]): number => frames.filter((value, i) => i > 0 && value !== frames[i - 1]).length;

describe('useStuckOnScroll', () => {
  beforeEach(() => { jest.useFakeTimers(); });
  afterEach(() => { jest.useRealTimers(); });

  it('scrolled slowly down and back up across the threshold while the strip shrinks, changes state once each way', () => {
    const steps = [...slowly(1), ...slowly(-1), ...slowly(-1)];

    const frames = stuckFramesOf(150, steps);

    expect(togglesOf(frames)).toBe(2);
  });

  it('first stuck while its compact height arrives after the transition and the page anchors the shrink, stays stuck', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => { result.current.onLayout(layoutOf(TOP, 0)); result.current.onStripLayout(layoutOf(0, REST)); });
    act(() => result.current.onScroll(scrollTo(TOP + 1)));
    act(() => { jest.advanceTimersByTime(FRAME_MS * 12); });

    act(() => result.current.onScroll(scrollTo(TOP + 1 + SCROLLED - (REST - COMPACT))));

    expect(result.current.stuck).toBe(true);
  });

  it('once stuck with a known compact height, reserves the height the strip lost', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => { result.current.onLayout(layoutOf(TOP, 0)); result.current.onStripLayout(layoutOf(0, REST)); result.current.onScroll(scrollTo(260)); });

    act(() => result.current.onStripLayout(layoutOf(0, COMPACT)));

    expect(result.current.reserve).toBe(REST - COMPACT);
  });

  it('scrolled back past the release within the transition, keeps its state until the transition ends', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => { result.current.onLayout(layoutOf(TOP, 0)); result.current.onScroll(scrollTo(260)); });

    act(() => result.current.onScroll(scrollTo(100)));

    expect(result.current.stuck).toBe(true);
  });

  it('let go, holds no reserve', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => { result.current.onLayout(layoutOf(TOP, 0)); result.current.onStripLayout(layoutOf(0, REST)); result.current.onScroll(scrollTo(260)); result.current.onStripLayout(layoutOf(0, COMPACT)); });
    act(() => { jest.advanceTimersByTime(FRAME_MS * 20); });

    act(() => result.current.onScroll(scrollTo(60)));

    expect([result.current.stuck, result.current.reserve]).toEqual([false, 0]);
  });
});
