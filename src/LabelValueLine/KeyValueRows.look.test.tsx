import { render, screen } from '@testing-library/react';

import { KeyValueRows } from './KeyValueRows';

const ROWS = [{ key: 'a', label: 'A', value: '1' }, { key: 'b', label: 'B', value: '2' }];

describe('KeyValueRows look', () => {
  it('with a row gap, spaces rows by it and drops the row padding', () => {
    render(<KeyValueRows rowGap={4} rows={ROWS} testID="kv" />);

    const style = { gap: getComputedStyle(screen.getByTestId('kv')).rowGap, pad: getComputedStyle(screen.getByTestId('kv-a')).paddingTop };

    expect(style).toEqual({ gap: '4px', pad: '0px' });
  });

  it('with right value alignment, right-aligns the value in the remaining width', () => {
    render(<KeyValueRows rows={ROWS} testID="kv" valueAlign="right" />);

    const value = getComputedStyle(screen.getByTestId('kv-a-value'));

    expect({ align: value.textAlign, grow: value.flexGrow }).toEqual({ align: 'right', grow: '1' });
  });

  it('with no look props, keeps the left value and the 2 px row padding', () => {
    render(<KeyValueRows rows={ROWS} testID="kv" />);

    const style = { right: getComputedStyle(screen.getByTestId('kv-a-value')).textAlign === 'right', pad: getComputedStyle(screen.getByTestId('kv-a')).paddingTop };

    expect(style).toEqual({ right: false, pad: '2px' });
  });

  it('with a value longer than its row and no break points, lets the value shrink and wrap inside the row', () => {
    render(<KeyValueRows rows={[{ key: 'a', label: 'A', value: '0'.repeat(42) }]} testID="kv" />);

    const value = getComputedStyle(screen.getByTestId('kv-a-value'));

    expect({ shrink: value.flexShrink, min: value.minWidth, wrap: screen.getByTestId('kv-a-value').style.overflowWrap }).toEqual({ shrink: '1', min: '0px', wrap: 'anywhere' });
  });
});
