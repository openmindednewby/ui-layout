import { fireEvent, render, screen } from '@testing-library/react';

import { FlowCheckRow } from './FlowCheckRow';

const COLORS = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(200, 0, 0)', text: 'rgb(3, 3, 3)', muted: 'rgb(4, 4, 4)' };

const renderRow = (onPress: () => void): void => {
  render(<FlowCheckRow side actions={<span>Locked</span>} colors={COLORS} meta="2 hits" status={<span />} testID="row" title="Watchlist" onPress={onPress} />);
};

describe('FlowCheckRow hit area', () => {
  it('with onPress, a tap on the actions area around the buttons opens the row', () => {
    const onPress = jest.fn();
    renderRow(onPress);

    fireEvent.click(screen.getByTestId('row-actions'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with onPress, a tap on the text column opens the row once', () => {
    const onPress = jest.fn();
    renderRow(onPress);

    fireEvent.click(screen.getByTestId('row-main'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
