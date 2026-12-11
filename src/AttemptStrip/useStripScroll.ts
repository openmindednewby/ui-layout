import { useState } from 'react';

import { peekCardWidth, stripEdges } from './stripScroll';

import type { StripEdges } from './stripScroll';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

const SCROLL_THROTTLE_MS = 16;

export interface StripScroll {
  cardWidth: number | undefined;
  edges: StripEdges;
  scrollerProps: {
    onLayout: (event: LayoutChangeEvent) => void;
    onContentSizeChange: (width: number) => void;
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
    scrollEventThrottle: number;
  };
}

/** Measures a horizontal strip and returns the peek card width, the edges with more cards, and the scroller handlers. */
export const useStripScroll = (count: number, minWidth: number, gap: number): StripScroll => {
  const [viewport, setViewport] = useState(0);
  const [content, setContent] = useState(0);
  const [offset, setOffset] = useState(0);
  return {
    cardWidth: peekCardWidth({ viewport, count, minWidth, gap }),
    edges: stripEdges({ offset, content, viewport }),
    scrollerProps: {
      onLayout: (event) => setViewport(event.nativeEvent.layout.width),
      onContentSizeChange: (width) => setContent(width),
      onScroll: (event) => setOffset(event.nativeEvent.contentOffset.x),
      scrollEventThrottle: SCROLL_THROTTLE_MS,
    },
  };
};
