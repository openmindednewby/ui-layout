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
});
