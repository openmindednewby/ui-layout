import { CSS_EASE } from './scrollSpy';

export const NAV_SCROLL_MS = 1144;

/** Something that scrolls to a y offset without its own animation. */
export interface ScrollTarget {
  scrollTo: (options: { y: number; animated: boolean }) => void;
}

/** Scrolls `target` from `from` to `to` over `duration` ms on the CSS ease; jumps when `reduceMotion`. Returns a cancel. */
export function easedScrollTo(target: ScrollTarget, from: number, to: number, duration: number = NAV_SCROLL_MS, reduceMotion: boolean = false): () => void {
  if (reduceMotion || duration <= 0) {
    target.scrollTo({ y: to, animated: false });
    return () => undefined;
  }
  const start = Date.now();
  let frame = 0;
  const tick = (): void => {
    const progress = Math.min(1, (Date.now() - start) / duration);
    target.scrollTo({ y: from + (to - from) * CSS_EASE(progress), animated: false });
    if (progress < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
