import { render, screen } from '@testing-library/react';

import { DayGroupedList } from './DayGroupedList';

interface Item { id: string; at: string }

const ITEMS: Item[] = [{ id: 'a', at: '2026-12-08T08:23' }, { id: 'b', at: '2026-12-07T21:19' }, { id: 'c', at: '2026-12-07T18:20' }];

const renderList = (): void => {
  render(<DayGroupedList dayLabel={(day) => `Day ${day}`} dayOf={(item: Item) => item.at.slice(0, 10)} items={ITEMS} keyOf={(item) => item.id} renderItem={(item) => <span data-testid={`row-${item.id}`}>{item.id}</span>} testID="days" />);
};

describe('DayGroupedList', () => {
  it('with items over two days, shows one heading per day above its items', () => {
    renderList();

    const headings = screen.getAllByRole('heading').map((node) => node.textContent);

    expect(headings).toEqual(['Day 2026-12-08', 'Day 2026-12-07']);
  });

  it('with items over two days, keeps each item under its own day', () => {
    renderList();

    const second = screen.getByTestId('days-group-2026-12-07');

    expect([second.contains(screen.getByTestId('row-b')), second.contains(screen.getByTestId('row-a'))]).toEqual([true, false]);
  });
});
