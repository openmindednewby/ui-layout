import { useCallback, useEffect, useRef, useState } from 'react';

import { Animated, Easing, Platform, type LayoutChangeEvent } from 'react-native';

export const TAB_INDICATOR_MS = 180;

export interface TabBox {
  x: number;
  width: number;
}

export interface TabIndicator {
  measured: boolean;
  activeBox: TabBox | undefined;
  left: Animated.Value | number;
  width: Animated.Value | number;
  onTabLayout: (index: number) => (event: LayoutChangeEvent) => void;
}

const slide = (value: Animated.Value, toValue: number): Animated.CompositeAnimation =>
  Animated.timing(value, { toValue, duration: TAB_INDICATOR_MS, easing: Easing.out(Easing.cubic), useNativeDriver: false });

/** Slides the underline to the measured active tab; on web the position is set in the render and a CSS transition slides it. */
export function useTabIndicator(activeIndex: number, reduced: boolean): TabIndicator {
  const [boxes, setBoxes] = useState<ReadonlyArray<TabBox | undefined>>([]);
  const left = useRef(new Animated.Value(0)).current;
  const width = useRef(new Animated.Value(0)).current;
  const placed = useRef(false);
  const activeBox = boxes[activeIndex];
  const targetX = activeBox?.x;
  const targetWidth = boxes[activeIndex]?.width;

  useEffect(() => {
    if (targetX === undefined || targetWidth === undefined || Platform.OS === 'web') return;
    if (reduced || !placed.current) {
      left.setValue(targetX);
      width.setValue(targetWidth);
      placed.current = true;
      return;
    }
    Animated.parallel([slide(left, targetX), slide(width, targetWidth)]).start();
  }, [targetX, targetWidth, reduced, left, width]);

  const onTabLayout = useCallback(
    (index: number) => (event: LayoutChangeEvent) => {
      const { x, width: tabWidth } = event.nativeEvent.layout;
      setBoxes((prev) => {
        const next = [...prev];
        next[index] = { x, width: tabWidth };
        return next;
      });
    },
    [],
  );

  if (Platform.OS === 'web') return { measured: targetX !== undefined, activeBox, left: targetX ?? 0, width: targetWidth ?? 0, onTabLayout };
  return { measured: targetX !== undefined, activeBox, left, width, onTabLayout };
}
