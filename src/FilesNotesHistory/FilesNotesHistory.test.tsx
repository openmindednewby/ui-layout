import { Text } from 'react-native';

import { render, screen } from '@testing-library/react';

import { FilesNotesHistory } from './FilesNotesHistory';
import { RunHistoryRow } from './RunHistoryRow';

describe('FilesNotesHistory', () => {
  it('with a history slot, renders files, notes and history in that order', () => {
    render(<FilesNotesHistory files={<Text>f</Text>} history={<Text>h</Text>} notes={<Text>n</Text>} testID="fnh" />);

    const order = screen.getByTestId('fnh').textContent;

    expect(order).toBe('fnh');
  });

  it('without a history slot, leaves the history box out', () => {
    render(<FilesNotesHistory files={<Text>f</Text>} notes={<Text>n</Text>} testID="fnh" />);

    const history = screen.queryByTestId('fnh-history');

    expect(history).toBeNull();
  });
});

describe('RunHistoryRow', () => {
  it('without a meta line, shows only the title', () => {
    render(<RunHistoryRow testID="runs" title="History: 1 run" />);

    const meta = screen.queryByTestId('runs-meta');

    expect(meta).toBeNull();
    expect(screen.getByTestId('runs-title').textContent).toBe('History: 1 run');
  });
});

describe('RunHistoryRow inset', () => {
  it('without inset, draws the card and the row as one box with no inner row', () => {
    render(<RunHistoryRow testID="runs" title="History: 1 run" />);

    const row = screen.queryByTestId('runs-row');

    expect(row).toBeNull();
    expect(getComputedStyle(screen.getByTestId('runs')).flexDirection).toBe('row');
  });

  it('with inset, nests a row with the 6 px row padding above and below and none at the sides inside the card', () => {
    render(<RunHistoryRow inset testID="runs" title="History: 1 run" />);

    const row = screen.getByTestId('runs-row');

    const style = getComputedStyle(row);
    expect(row.parentElement).toBe(screen.getByTestId('runs'));
    expect({ top: style.paddingTop, bottom: style.paddingBottom, left: style.paddingLeft }).toEqual({ top: '6px', bottom: '6px', left: '0px' });
    expect(screen.getByTestId('runs-title').parentElement).toBe(row);
  });
});
