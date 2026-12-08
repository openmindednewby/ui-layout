export interface DayGroup<T> {
  day: string;
  items: T[];
}

/** Consecutive items that share a day, in their given order; a day seen again after another day starts a new group. */
export function groupByDay<T>(items: readonly T[], dayOf: (item: T) => string): Array<DayGroup<T>> {
  return items.reduce<Array<DayGroup<T>>>((groups, item) => {
    const day = dayOf(item);
    const last = groups[groups.length - 1];
    if (last !== undefined && last.day === day) {
      last.items.push(item);
      return groups;
    }
    return [...groups, { day, items: [item] }];
  }, []);
}
