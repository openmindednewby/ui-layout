import { render, screen, within } from '@testing-library/react';

import { FlowCheckRow } from './FlowCheckRow';

const COLORS = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(200, 0, 0)', text: 'rgb(3, 3, 3)', muted: 'rgb(4, 4, 4)' };

const renderSide = (side: boolean): void => {
  render(<FlowCheckRow actions={<button type="button">Decide</button>} colors={COLORS} meta="2 hits" reason="Waits for you" side={side} status={<span />} testID="row" title="Watchlist" />);
};

describe('FlowCheckRow side layout', () => {
  it('with side, keeps the meta in the text column under the title', () => {
    renderSide(true);

    const main = screen.getByTestId('row-main');

    expect(within(main).queryByTestId('row-meta')).not.toBeNull();
  });

  it('with side, puts only the text column and the actions in the row', () => {
    renderSide(true);

    const children = Array.from(screen.getByTestId('row').children).map((child) => child.getAttribute('data-testid'));

    expect(children).toEqual(['row-main', 'row-actions']);
  });

  it('without side, keeps the meta outside the text column', () => {
    renderSide(false);

    const main = screen.getByTestId('row-main');

    expect(within(main).queryByTestId('row-meta')).toBeNull();
  });
});
