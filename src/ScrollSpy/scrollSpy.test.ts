import { CSS_EASE, cubicBezierEase } from './scrollSpy';
import { easedScrollTo } from './easedScroll';
import { pickSpyIndex } from '../SectionIndexLayout/scrollSpy';

const MID = { top: 0, height: 800, atStart: false, atEnd: false };

describe('cubicBezierEase', () => {
  it('at both ends, returns 0 and 1', () => {
    const ease = cubicBezierEase(0.25, 0.1, 0.25, 1);

    const ends = [ease(0), ease(1)].map((value) => Math.round(value * 1000) / 1000);

    expect(ends).toEqual([0, 1]);
  });

  it('at half time on the CSS ease, is past half way', () => {
    const half = CSS_EASE(0.5);

    expect(half).toBeGreaterThan(0.75);
  });
});

describe('easedScrollTo', () => {
  it('with reduced motion, jumps to the goal at once', () => {
    const target = { scrollTo: jest.fn() };

    easedScrollTo(target, 0, 500, 1144, true);

    expect(target.scrollTo.mock.calls).toEqual([[{ y: 500, animated: false }]]);
  });

  it('after the duration, lands exactly on the goal', () => {
    jest.useFakeTimers();
    const target = { scrollTo: jest.fn() };

    easedScrollTo(target, 0, 500, 1144);
    jest.advanceTimersByTime(1300);

    expect(target.scrollTo.mock.calls.at(-1)).toEqual([{ y: 500, animated: false }]);
    jest.useRealTimers();
  });
});

describe('pickSpyIndex', () => {
  it('with an activation offset, picks the section crossing that pixel line', () => {
    const tops = [-400, 60, 300];

    const index = pickSpyIndex(tops, MID, 0.3, 80);

    expect(index).toBe(1);
  });
});
