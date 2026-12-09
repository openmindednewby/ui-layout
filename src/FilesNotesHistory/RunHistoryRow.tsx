import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const styles = StyleSheet.create({
  card: { alignItems: 'center', borderRadius: 8, borderWidth: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', minWidth: 0, padding: 16 },
  title: { fontSize: 14, fontWeight: '700' },
  end: { alignItems: 'center', flexDirection: 'row', flexShrink: 1, flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' },
  meta: { flexShrink: 1, fontSize: 12 },
});

export interface RunHistoryRowProps {
  title: string;
  meta?: string;
  action?: React.ReactNode;
  testID: string;
}

/** One bordered row: the run count as a bold title, the latest run line and an action at the end. */
export const RunHistoryRow = ({ title, meta, action, testID }: RunHistoryRowProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]} testID={`${testID}-title`}>{title}</Text>
      <View style={styles.end}>
        {meta === undefined ? null : <Text style={[styles.meta, { color: theme.colors.textSecondary }]} testID={`${testID}-meta`}>{meta}</Text>}
        {action}
      </View>
    </View>
  );
};
