import { groupByDay } from './groupByDay';

const dayOf = (item: { at: string }): string => item.at.slice(0, 10);

describe('groupByDay', () => {
  it('with items over two days, returns one group per day in the given order', () => {
    const items = [{ at: '2026-12-08T08:23' }, { at: '2026-12-07T21:19' }, { at: '2026-12-07T18:20' }];

    const groups = groupByDay(items, dayOf);

    expect(groups.map((group) => ({ day: group.day, count: group.items.length }))).toEqual([{ day: '2026-12-08', count: 1 }, { day: '2026-12-07', count: 2 }]);
  });

  it('with a day seen again after another day, starts a new group', () => {
    const items = [{ at: '2026-12-08T08:23' }, { at: '2026-12-07T21:19' }, { at: '2026-12-08T09:00' }];

    const groups = groupByDay(items, dayOf);

    expect(groups.map((group) => group.day)).toEqual(['2026-12-08', '2026-12-07', '2026-12-08']);
  });

  it('with no items, returns no groups', () => {
    const groups = groupByDay([], dayOf);

    expect(groups).toEqual([]);
  });
});
