import { useCallback, useState } from 'react';

import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const SLACK_PX = 1;

export interface ListMetrics {
  contentHeight: number;
  viewportHeight: number;
  offset: number;
}

/** True while rows remain hidden past the list's bottom edge. */
export function hasMoreBelow({ contentHeight, viewportHeight, offset }: ListMetrics): boolean {
  return viewportHeight > 0 && contentHeight - viewportHeight - offset > SLACK_PX;
}

export interface MoreBelowHandlers {
  visible: boolean;
  onLayout: (event: LayoutChangeEvent) => void;
  onContentSizeChange: (width: number, height: number) => void;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

/** Tracks a vertical scroll list and says whether more rows follow below. */
export function useMoreBelow(): MoreBelowHandlers {
  const [metrics, setMetrics] = useState<ListMetrics>({ contentHeight: 0, viewportHeight: 0, offset: 0 });
  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const viewportHeight = event.nativeEvent.layout.height;
    setMetrics((prev) => ({ ...prev, viewportHeight }));
  }, []);
  const onContentSizeChange = useCallback(
    (_width: number, contentHeight: number) => setMetrics((prev) => ({ ...prev, contentHeight })),
    [],
  );
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.y;
    setMetrics((prev) => ({ ...prev, offset }));
  }, []);
  return { visible: hasMoreBelow(metrics), onLayout, onContentSizeChange, onScroll };
}
