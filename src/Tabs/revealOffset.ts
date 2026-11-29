const REVEAL_PAD_PX = 24;

export interface RevealInput {
  x: number;
  width: number;
  viewportWidth: number;
  offset: number;
}

/** The scroll offset that brings a tab fully into view, or undefined when it already shows. */
export function revealOffset({ x, width, viewportWidth, offset }: RevealInput): number | undefined {
  if (viewportWidth <= 0) return undefined;
  const start = Math.max(0, x - REVEAL_PAD_PX);
  if (x < offset) return start;
  const end = x + width;
  if (end > offset + viewportWidth) return Math.min(start, end - viewportWidth + REVEAL_PAD_PX);
  return undefined;
}
