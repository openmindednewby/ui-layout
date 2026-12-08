const BISECT_STEPS = 30;

function bezier(t: number, a: number, b: number): number {
  return 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
}

/** A CSS cubic-bezier timing function as a progress map from 0..1 to 0..1. */
export function cubicBezierEase(x1: number, y1: number, x2: number, y2: number): (progress: number) => number {
  return (progress) => {
    let lo = 0;
    let hi = 1;
    for (let step = 0; step < BISECT_STEPS; step += 1) {
      const mid = (lo + hi) / 2;
      if (bezier(mid, x1, x2) < progress) lo = mid;
      else hi = mid;
    }
    return bezier((lo + hi) / 2, y1, y2);
  };
}

/** The CSS `ease` curve. */
export const CSS_EASE = cubicBezierEase(0.25, 0.1, 0.25, 1);
