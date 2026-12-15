import { useCallback, useMemo, useRef, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { STUCK_TRANSITION_MS } from './stuckTransition';

const DEFAULT_RELEASE = 24;

export interface StuckOnScroll {
  stuck: boolean;
  reserve: number;
  onLayout: (event: LayoutChangeEvent) => void;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onStripLayout: (event: LayoutChangeEvent) => void;
}

interface StuckState {
  stuck: boolean;
  reserve: number;
}

const REST_STATE: StuckState = { stuck: false, reserve: 0 };

/** Whether a sticky header is stuck (lets go `release` px, or its own rest height if larger, above its place); `reserve` is the height the stuck strip lost, kept as space below it so the page never shifts. */
export function useStuckOnScroll(release: number = DEFAULT_RELEASE, unmeasuredTop: number = Number.POSITIVE_INFINITY): StuckOnScroll {
  const top = useRef(unmeasuredTop);
  const heights = useRef({ rest: 0, stuck: 0 });
  const settleUntil = useRef(0);
  const current = useRef<StuckState>(REST_STATE);
  const [state, setState] = useState<StuckState>(REST_STATE);
  const show = useCallback((next: StuckState) => {
    if (next.stuck === current.current.stuck && next.reserve === current.current.reserve) return;
    current.current = next;
    setState(next);
  }, []);
  const lostHeight = useCallback(() => (heights.current.stuck > 0 ? Math.max(heights.current.rest - heights.current.stuck, 0) : 0), []);
  const onLayout = useCallback((event: LayoutChangeEvent) => { top.current = event.nativeEvent.layout.y; }, []);
  const onStripLayout = useCallback((event: LayoutChangeEvent) => {
    const { stuck } = current.current;
    heights.current = { ...heights.current, [stuck ? 'stuck' : 'rest']: event.nativeEvent.layout.height };
    show({ stuck, reserve: stuck ? lostHeight() : 0 });
  }, [lostHeight, show]);
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (Date.now() < settleUntil.current) return;
    const offset = event.nativeEvent.contentOffset.y;
    const was = current.current.stuck;
    const stuck = was ? offset > Math.max(top.current - Math.max(release, heights.current.rest), 0) : offset > top.current;
    if (stuck === was) return;
    settleUntil.current = Date.now() + STUCK_TRANSITION_MS;
    show({ stuck, reserve: stuck ? lostHeight() : 0 });
  }, [release, lostHeight, show]);
  return useMemo(() => ({ ...state, onLayout, onScroll, onStripLayout }), [state, onLayout, onScroll, onStripLayout]);
}
