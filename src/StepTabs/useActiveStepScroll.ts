import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { LayoutChangeEvent, ScrollView } from 'react-native';

const REVEAL_INSET = 44;

export interface ActiveStepScroll {
  ref: React.RefObject<ScrollView | null>;
  onStepLayout: (key: string) => (event: LayoutChangeEvent) => void;
}

/** Keeps the selected step of a sideways-scrolling compact strip in view, one chip of context before it. */
export function useActiveStepScroll(compact: boolean, activeKey: string): ActiveStepScroll {
  const ref = useRef<ScrollView | null>(null);
  const offsets = useRef(new Map<string, number>());
  const reveal = useCallback((key: string) => {
    const x = offsets.current.get(key);
    if (compact && x !== undefined) ref.current?.scrollTo({ x: Math.max(0, x - REVEAL_INSET), animated: false });
  }, [compact]);
  useEffect(() => { reveal(activeKey); }, [activeKey, reveal]);
  const onStepLayout = useCallback((key: string) => (event: LayoutChangeEvent) => {
    offsets.current.set(key, event.nativeEvent.layout.x);
    if (key === activeKey) reveal(key);
  }, [activeKey, reveal]);
  return useMemo(() => ({ ref, onStepLayout }), [onStepLayout]);
}
