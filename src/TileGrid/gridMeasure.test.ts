import { nextGridMeasure, UNMEASURED } from './gridMeasure';

const columnsAt = (width: number | null): number => (width === null ? 1 : Math.floor(width / 100));

describe('nextGridMeasure', () => {
  it('with a 0 px width, stays unmeasured', () => {
    const next = nextGridMeasure(UNMEASURED, 0, columnsAt);

    expect(next).toBe(UNMEASURED);
  });

  it('with a first width that changes the column count, records it as settling', () => {
    const next = nextGridMeasure(UNMEASURED, 336, columnsAt);

    expect(next).toEqual({ width: 336, settling: true });
  });

  it('with a wider width right after its own column change, ignores it', () => {
    const next = nextGridMeasure({ width: 336, settling: true }, 565, columnsAt);

    expect(next).toEqual({ width: 336, settling: false });
  });

  it('with a wider width once settled, takes it (a real resize)', () => {
    const next = nextGridMeasure({ width: 336, settling: false }, 1000, columnsAt);

    expect(next).toEqual({ width: 1000, settling: true });
  });

  it('with a narrower width while settling, takes it', () => {
    const next = nextGridMeasure({ width: 500, settling: true }, 336, columnsAt);

    expect(next).toEqual({ width: 336, settling: true });
  });
});
