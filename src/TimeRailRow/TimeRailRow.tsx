import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

export interface TimeRailRowProps {
  time: string;
  rail: React.ReactNode;
  children: React.ReactNode;
  aside?: React.ReactNode;
  stacked?: boolean;
  timeWidth?: number;
  /** `tight` drops the padding for one-line entries; `entry` is a centred 54 px row for a list that runs to the card's edge. */
  look?: 'tight' | 'entry';
  /** Draws a line above the row. */
  divided?: boolean;
  testID?: string;
}

const styles = StyleSheet.create({
  aside: { flexShrink: 0 },
  body: { flex: 1, gap: 3, minWidth: 0 },
  row: { borderRadius: 10, columnGap: 8, flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 10, rowGap: 4 },
  time: { fontSize: 13, lineHeight: 19, paddingTop: 2, width: 44 },
  tight: { borderRadius: 0, columnGap: 6, minHeight: 22, paddingHorizontal: 0, paddingVertical: 0 },
  entry: { alignItems: 'center', borderRadius: 0, columnGap: 6, minHeight: 54, paddingHorizontal: 14, paddingVertical: 6 },
  entryBody: { gap: 0 },
  lookTime: { fontSize: 14, lineHeight: 20, paddingTop: 0 },
});

/** Molecule: a list entry laid out as a time column, a rail marker, the body slot and an optional aside (below the body when stacked). */
export const TimeRailRow = ({ time, rail, children, aside, stacked = false, timeWidth, look, divided = false, testID }: TimeRailRowProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const box = look === undefined ? null : styles[look];
  const line = divided ? { borderTopColor: colors.border, borderTopWidth: 1 } : null;
  return (
    <View style={[styles.row, box, line]} testID={testID}>
      <Text style={[styles.time, { color: colors.textSecondary }, look === undefined ? null : styles.lookTime, timeWidth === undefined ? null : { width: timeWidth }]} testID={testID === undefined ? undefined : `${testID}-time`}>{time}</Text>
      <View>{rail}</View>
      <View style={[styles.body, look === undefined ? null : styles.entryBody]}>
        {children}
        {stacked ? aside : null}
      </View>
      {!stacked && aside !== undefined ? <View style={styles.aside}>{aside}</View> : null}
    </View>
  );
};
