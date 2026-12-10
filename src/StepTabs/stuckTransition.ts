import { Platform, type ViewStyle } from 'react-native';

export const STUCK_TRANSITION_MS = 180;

const STUCK_EASE = 'cubic-bezier(0.2, 0, 0, 1)';
const FADE_FROM = 0.6;
const LIFT_FROM = -4;

type Keyframe = Record<'from' | 'to', { opacity: number; transform?: string }>;

export type StuckTransition = ViewStyle & {
  animationDuration?: string;
  animationKeyframes?: Keyframe[];
  animationTimingFunction?: string;
  transitionDuration?: string;
  transitionProperty?: string;
  transitionTimingFunction?: string;
};

const STUCK_FRAMES: Keyframe[] = [{ from: { opacity: FADE_FROM, transform: `translateY(${String(LIFT_FROM)}px)` }, to: { opacity: 1, transform: 'translateY(0px)' } }];
const REST_FRAMES: Keyframe[] = [{ from: { opacity: FADE_FROM }, to: { opacity: 1 } }];

/** The one web fade the strip plays when it sticks or lets go; none under reduced motion or off web. */
export function stuckTransitionOf(stuck: boolean, reduced: boolean, platform: string = Platform.OS): StuckTransition {
  if (platform !== 'web' || reduced) return {};
  const duration = `${String(STUCK_TRANSITION_MS)}ms`;
  return { animationDuration: duration, animationKeyframes: stuck ? STUCK_FRAMES : REST_FRAMES, animationTimingFunction: STUCK_EASE, transitionDuration: duration, transitionProperty: 'box-shadow', transitionTimingFunction: STUCK_EASE };
}
