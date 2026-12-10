import { render, screen } from '@testing-library/react';

import { Text } from 'react-native';

import { TimeRailRow } from './TimeRailRow';

function rowWith(stacked: boolean): HTMLElement {
  render(<TimeRailRow aside={<Text testID="aside">A</Text>} rail={<Text>R</Text>} stacked={stacked} testID="row" time="09:20"><Text testID="body">B</Text></TimeRailRow>);
  return screen.getByTestId('row');
}

describe('TimeRailRow', () => {
  it('when not stacked, places the aside as the last column of the row', () => {
    const row = rowWith(false);

    const last = row.lastElementChild as HTMLElement;

    expect(last.contains(screen.getByTestId('aside')) && !last.contains(screen.getByTestId('body'))).toBe(true);
  });

  it('when stacked, places the aside under the body in the same column', () => {
    rowWith(true);

    const bodyColumn = screen.getByTestId('body').parentElement as HTMLElement;

    expect(bodyColumn.contains(screen.getByTestId('aside'))).toBe(true);
  });
});
