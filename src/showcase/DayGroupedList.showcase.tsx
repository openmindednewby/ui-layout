import React from 'react';
import { Text, View } from 'react-native';

import { TextKind } from '../AppText/TextKind';
import { DayGroupedList } from '../DayGroupedList/DayGroupedList';

const PHONE_COLUMN = 336;
const WIDE_COLUMN = 1000;
const SECTION_GAP = 24;
const ROW_PADDING = 8;

interface ShowcaseRow { id: string; at: string; label: string }

const ROWS: ShowcaseRow[] = [
  { id: 'r1', at: '2026-12-08T08:23', label: 'showcase.dayGroupedList.first' },
  { id: 'r2', at: '2026-12-07T21:19', label: 'showcase.dayGroupedList.second' },
  { id: 'r3', at: '2026-12-07T18:20', label: 'showcase.dayGroupedList.third' },
];

const list = (testID: string, dayKind?: TextKind): React.ReactElement => (
  <DayGroupedList dayKind={dayKind} dayLabel={(day) => day} dayOf={(row: ShowcaseRow) => row.at.slice(0, 10)} items={ROWS} keyOf={(row) => row.id} renderItem={(row) => <View style={{ padding: ROW_PADDING }}><Text>{row.label}</Text></View>} testID={testID} />
);

/** Showcase story: three rows over two days, one heading per day, in a 336 px phone column and a 1000 px column, plus a phone column with the 14 px Muted day kind. */
export const DayGroupedListShowcase = (): React.ReactElement => (
  <View style={{ gap: SECTION_GAP }}>
    <View style={{ width: PHONE_COLUMN }}>{list('day-grouped-phone')}</View>
    <View style={{ width: WIDE_COLUMN }}>{list('day-grouped-wide')}</View>
    <View style={{ width: PHONE_COLUMN }}>{list('day-grouped-muted', TextKind.Muted)}</View>
  </View>
);
