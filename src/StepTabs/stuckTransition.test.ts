import { stuckTransitionOf } from './stuckTransition';

describe('stuckTransitionOf', () => {
  it('on web with motion allowed, plays one 180 ms fade', () => {
    const style = stuckTransitionOf(true, false, 'web');

    expect([style.animationDuration, style.transitionDuration]).toEqual(['180ms', '180ms']);
  });

  it('under reduced motion, plays nothing', () => {
    const style = stuckTransitionOf(true, true, 'web');

    expect(style).toEqual({});
  });

  it('off web, plays nothing', () => {
    const style = stuckTransitionOf(false, false, 'ios');

    expect(style).toEqual({});
  });

  it('sticking and letting go, play different frames so each change replays the fade', () => {
    const frames = [stuckTransitionOf(true, false, 'web').animationKeyframes, stuckTransitionOf(false, false, 'web').animationKeyframes];

    expect(frames[0]).not.toEqual(frames[1]);
  });
});
