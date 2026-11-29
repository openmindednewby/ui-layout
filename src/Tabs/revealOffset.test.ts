import { revealOffset } from './revealOffset';

describe('revealOffset', () => {
  it('with the tab fully inside the viewport, returns undefined', () => {
    const input = { x: 100, width: 80, viewportWidth: 360, offset: 0 };

    const result = revealOffset(input);

    expect(result).toBeUndefined();
  });

  it('with the tab past the end edge, scrolls so its end shows with padding', () => {
    const input = { x: 400, width: 100, viewportWidth: 360, offset: 0 };

    const result = revealOffset(input);

    expect(result).toBe(164);
  });

  it('with the tab before the start edge, scrolls so its start shows with padding', () => {
    const input = { x: 50, width: 80, viewportWidth: 360, offset: 200 };

    const result = revealOffset(input);

    expect(result).toBe(26);
  });

  it('with a tab wider than the viewport, aligns its start rather than its end', () => {
    const input = { x: 500, width: 400, viewportWidth: 360, offset: 0 };

    const result = revealOffset(input);

    expect(result).toBe(476);
  });

  it('with an unmeasured viewport, returns undefined', () => {
    const input = { x: 400, width: 100, viewportWidth: 0, offset: 0 };

    const result = revealOffset(input);

    expect(result).toBeUndefined();
  });
});
