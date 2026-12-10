import { RowDensity } from '../RowDensity';
import { rowDensityStyle } from './rowDensityStyle';

describe('rowDensityStyle', () => {
  it('with flush density, drops the row padding and rounds the corners to 10 px', () => {
    const density = RowDensity.Flush;

    const style = rowDensityStyle(density);

    expect(style).toEqual({ borderRadius: 10, paddingHorizontal: 0, paddingVertical: 0 });
  });

  it('with compact density, trims the vertical padding to 6 px', () => {
    const density = RowDensity.Compact;

    const style = rowDensityStyle(density);

    expect(style).toEqual({ paddingVertical: 6 });
  });

  it('with comfortable density, keeps the row padding', () => {
    const density = RowDensity.Comfortable;

    const style = rowDensityStyle(density);

    expect(style).toEqual({});
  });
});
