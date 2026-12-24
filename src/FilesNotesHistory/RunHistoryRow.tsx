import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';
import { cardBoxStyle, cardInsetRowStyle, cardTitleStyle, useCardLook } from '../SectionCard/CardLook';
import type { CardLook } from '../SectionCard/CardLook';

const styles = StyleSheet.create({
  box: { borderRadius: 8, borderWidth: 1, minWidth: 0, padding: 16 },
  row: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', minWidth: 0 },
  title: { fontSize: 14, fontWeight: '700' },
  end: { alignItems: 'center', flexDirection: 'row', flexShrink: 1, flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' },
  meta: { flexShrink: 1, fontSize: 12 },
});

export interface RunHistoryRowProps {
  title: string;
  meta?: string;
  action?: React.ReactNode;
  look?: CardLook;
  inset?: boolean;
  testID: string;
}

/** One bordered row: the run count as a bold title, the latest run line and an action at the end; `inset` nests the row in the card with its own padding. */
export const RunHistoryRow = ({ title, meta, action, look, inset = false, testID }: RunHistoryRowProps): React.ReactElement => {
  const { theme } = useUi();
  const resolved = useCardLook(look);
  const boxStyle = [styles.box, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, cornerStyle(theme, 'card'), cardBoxStyle(resolved)];
  const content = (
    <>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }, cardTitleStyle(resolved)]} testID={`${testID}-title`}>{title}</Text>
      <View style={styles.end}>
        {meta === undefined ? null : <Text style={[styles.meta, { color: theme.colors.textSecondary }]} testID={`${testID}-meta`}>{meta}</Text>}
        {action}
      </View>
    </>
  );
  if (!inset) return <View style={[styles.row, boxStyle]} testID={testID}>{content}</View>;
  return (
    <View style={boxStyle} testID={testID}>
      <View style={[styles.row, cardInsetRowStyle()]} testID={`${testID}-row`}>{content}</View>
    </View>
  );
};
