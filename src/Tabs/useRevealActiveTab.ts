import { useEffect, useRef, type RefObject } from 'react';

import type { ScrollView } from 'react-native';

import { revealOffset } from './revealOffset';

export interface RevealActiveTabInput {
  box: { x: number; width: number } | undefined;
  viewportWidth: number;
  offset: number;
  reduced: boolean;
}

/** Scrolls the tab strip so the active tab is fully in view whenever it or the strip width changes. */
export function useRevealActiveTab({ box, viewportWidth, offset, reduced }: RevealActiveTabInput): RefObject<ScrollView | null> {
  const scrollRef = useRef<ScrollView | null>(null);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;
  const boxX = box?.x;
  const boxWidth = box?.width;
  useEffect(() => {
    if (boxX === undefined || boxWidth === undefined) return;
    const x = revealOffset({ x: boxX, width: boxWidth, viewportWidth, offset: offsetRef.current });
    if (x === undefined) return;
    scrollRef.current?.scrollTo({ x, animated: !reduced });
  }, [boxX, boxWidth, viewportWidth, reduced]);
  return scrollRef;
}
