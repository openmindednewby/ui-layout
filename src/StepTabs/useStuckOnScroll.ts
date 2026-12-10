import { useCallback, useMemo, useRef, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const DEFAULT_RELEASE = 24;

export interface StuckOnScroll {
  stuck: boolean;
  onLayout: (event: LayoutChangeEvent) => void;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

/** Whether a sticky header is stuck; it lets go `release` px above its place, or at the top at the latest. */
export function useStuckOnScroll(release: number = DEFAULT_RELEASE, unmeasuredTop: number = Number.POSITIVE_INFINITY): StuckOnScroll {
  const top = useRef(unmeasuredTop);
  const [stuck, setStuck] = useState(false);
  const onLayout = useCallback((event: LayoutChangeEvent) => { top.current = event.nativeEvent.layout.y; }, []);
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.y;
    setStuck((was) => (was ? offset > Math.max(top.current - release, 0) : offset > top.current));
  }, [release]);
  return useMemo(() => ({ stuck, onLayout, onScroll }), [stuck, onLayout, onScroll]);
}
