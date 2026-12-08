import { useCallback, useState } from 'react';

interface ItemPlace {
  group: string;
  y: number;
}

export interface ItemTops {
  topOf: (key: string) => number | null;
  onGroupLayout: (group: string, y: number) => void;
  onItemLayout: (key: string, group: string, y: number) => void;
}

/** Each item's top inside the whole list: its group's top plus its own top inside that group. */
export function useItemTops(): ItemTops {
  const [groups, setGroups] = useState<Readonly<Record<string, number | undefined>>>({});
  const [items, setItems] = useState<Readonly<Record<string, ItemPlace | undefined>>>({});
  const onGroupLayout = useCallback((group: string, y: number) => setGroups((was) => (was[group] === y ? was : { ...was, [group]: y })), []);
  const onItemLayout = useCallback((key: string, group: string, y: number) => setItems((was) => (was[key]?.y === y && was[key]?.group === group ? was : { ...was, [key]: { group, y } })), []);
  const topOf = useCallback((key: string): number | null => {
    const place = items[key];
    const groupTop = place === undefined ? undefined : groups[place.group];
    return place === undefined || groupTop === undefined ? null : groupTop + place.y;
  }, [groups, items]);
  return { topOf, onGroupLayout, onItemLayout };
}
