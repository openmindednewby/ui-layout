import React, { useMemo } from 'react';

import { StyleSheet, View } from 'react-native';

import { AppText } from '../AppText/AppText';
import { TextKind } from '../AppText/TextKind';
import { groupByDay } from './groupByDay';

import type { ItemTops } from './useItemTops';

export interface DayGroupedListProps<T> {
  items: readonly T[];
  keyOf: (item: T) => string;
  dayOf: (item: T) => string;
  dayLabel: (day: string) => string;
  renderItem: (item: T) => React.ReactNode;
  itemTops?: ItemTops;
  dayKind?: TextKind;
  testID?: string;
}

const DAY_GROUPED_TEST_ID = 'day-grouped-list';

const styles = StyleSheet.create({
  group: { gap: 2 },
  heading: { paddingBottom: 4, paddingTop: 12 },
  list: { gap: 4 },
});

/** Items under one heading per day, in their given order; with itemTops it reports each item's top inside the whole list; `dayKind` sets the heading text kind (default Overline). */
export const DayGroupedList = <T,>({ items, keyOf, dayOf, dayLabel, renderItem, itemTops, dayKind = TextKind.Overline, testID = DAY_GROUPED_TEST_ID }: DayGroupedListProps<T>): React.ReactElement => {
  const groups = useMemo(() => groupByDay(items, dayOf), [items, dayOf]);
  return (
    <View style={styles.list} testID={testID}>
      {groups.map((group, index) => {
        const groupKey = `${group.day}#${String(index)}`;
        return (
          <View key={groupKey} style={styles.group} testID={`${testID}-group-${group.day}`} onLayout={(event) => itemTops?.onGroupLayout(groupKey, event.nativeEvent.layout.y)}>
            <View accessibilityRole="header" style={styles.heading}>
              <AppText kind={dayKind} testID={`${testID}-day-${group.day}`}>{dayLabel(group.day)}</AppText>
            </View>
            {group.items.map((item) => {
              const key = keyOf(item);
              return <View key={key} onLayout={(event) => itemTops?.onItemLayout(key, groupKey, event.nativeEvent.layout.y)}>{renderItem(item)}</View>;
            })}
          </View>
        );
      })}
    </View>
  );
};
