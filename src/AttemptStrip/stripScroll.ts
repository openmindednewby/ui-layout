const PEEK = 40;
const EDGE_SLACK = 1;

export interface StripSize {
  viewport: number;
  count: number;
  minWidth: number;
  gap: number;
}

export interface StripScrollState {
  offset: number;
  content: number;
  viewport: number;
}

export interface StripEdges {
  start: boolean;
  end: boolean;
}

/** Card width that leaves 40 px of the next card in view, or undefined when every card fits at its minimum width. */
export const peekCardWidth = ({ viewport, count, minWidth, gap }: StripSize): number | undefined => {
  if (viewport <= 0 || count * minWidth + (count - 1) * gap <= viewport) return undefined;
  const whole = Math.max(1, Math.floor((viewport - PEEK + gap) / (minWidth + gap)));
  return Math.max(minWidth, (viewport - PEEK - whole * gap) / whole);
};

/** Which edges of a horizontal strip have more cards beyond them. */
export const stripEdges = ({ offset, content, viewport }: StripScrollState): StripEdges => ({
  start: offset > EDGE_SLACK,
  end: offset + viewport < content - EDGE_SLACK,
});
