import { peekCardWidth, stripEdges } from './stripScroll';

const SIZE = { count: 3, gap: 8, minWidth: 148 };

describe('peekCardWidth', () => {
  it('with three cards in a 328 px phone strip, widens one card so 40 px of the next stays in view', () => {
    const viewport = 328;

    const width = peekCardWidth({ ...SIZE, viewport });

    expect(width).toBe(280);
  });

  it('with three cards in a 400 px strip, fits two whole cards and a 40 px peek', () => {
    const viewport = 400;

    const width = peekCardWidth({ ...SIZE, viewport });

    expect(width).toBe(172);
  });

  it('with every card fitting at its minimum width, leaves the width to flex', () => {
    const viewport = 1200;

    const width = peekCardWidth({ ...SIZE, viewport });

    expect(width).toBeUndefined();
  });

  it('with a strip narrower than one card and the peek, never goes below the minimum width', () => {
    const viewport = 160;

    const width = peekCardWidth({ ...SIZE, viewport });

    expect(width).toBe(148);
  });

  it('before the strip is measured, leaves the width to flex', () => {
    const viewport = 0;

    const width = peekCardWidth({ ...SIZE, viewport });

    expect(width).toBeUndefined();
  });
});

describe('stripEdges', () => {
  it('at the start of an overflowing strip, marks only the end edge as having more', () => {
    const scroll = { offset: 0, content: 460, viewport: 328 };

    const edges = stripEdges(scroll);

    expect(edges).toEqual({ start: false, end: true });
  });

  it('scrolled to the end, marks only the start edge as having more', () => {
    const scroll = { offset: 132, content: 460, viewport: 328 };

    const edges = stripEdges(scroll);

    expect(edges).toEqual({ start: true, end: false });
  });

  it('with content that fits, marks neither edge', () => {
    const scroll = { offset: 0, content: 300, viewport: 328 };

    const edges = stripEdges(scroll);

    expect(edges).toEqual({ start: false, end: false });
  });
});
