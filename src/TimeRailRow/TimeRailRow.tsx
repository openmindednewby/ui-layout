import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

export interface TimeRailRowProps {
  time: string;
  rail: React.ReactNode;
  children: React.ReactNode;
  aside?: React.ReactNode;
  stacked?: boolean;
  timeWidth?: number;
  testID?: string;
}

const styles = StyleSheet.create({
  aside: { flexShrink: 0 },
  body: { flex: 1, gap: 3, minWidth: 0 },
  row: { borderRadius: 10, columnGap: 8, flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 10, rowGap: 4 },
  time: { fontSize: 13, lineHeight: 19, paddingTop: 2, width: 44 },
});

/** Molecule: a list entry laid out as a time column, a rail marker, the body slot and an optional aside (below the body when stacked). */
export const TimeRailRow = ({ time, rail, children, aside, stacked = false, timeWidth, testID }: TimeRailRowProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={styles.row} testID={testID}>
      <Text style={[styles.time, { color: colors.textSecondary }, timeWidth === undefined ? null : { width: timeWidth }]} testID={testID === undefined ? undefined : `${testID}-time`}>{time}</Text>
      <View>{rail}</View>
      <View style={styles.body}>
        {children}
        {stacked ? aside : null}
      </View>
      {!stacked && aside !== undefined ? <View style={styles.aside}>{aside}</View> : null}
    </View>
  );
};
