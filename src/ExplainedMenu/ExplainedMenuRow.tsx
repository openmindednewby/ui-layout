import React, { useId } from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';

import type { ExplainedMenuItem } from './ExplainedMenuItem';

const CLEAR = 'transparent';

const styles = StyleSheet.create({
  box: { alignSelf: 'flex-start', borderRadius: 8, borderWidth: 1, maxWidth: '100%', paddingHorizontal: 12, paddingVertical: 6 },
  label: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  off: { opacity: 0.5 },
  row: { borderRadius: 8, borderWidth: 2, gap: 4, justifyContent: 'center', minHeight: MIN_TARGET_PX, padding: 8 },
  text: { fontSize: 13, lineHeight: 18 },
});

interface ExplainedMenuRowProps {
  item: ExplainedMenuItem;
  ink: string;
  isHighlighted: boolean;
  entryRef: (node: View | null) => void;
  onPick: () => void;
}

/** A menu entry with its explanation under the label; one that is off keeps its place and can still be read. */
export const ExplainedMenuRow = ({ item, ink, isHighlighted, entryRef, onPick }: ExplainedMenuRowProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const textId = useId();
  const highlight = { backgroundColor: isHighlighted ? colors.surfaceElevated : CLEAR, borderColor: isHighlighted ? ink : CLEAR };
  const described = { 'aria-describedby': textId } as object;
  return (
    <Pressable ref={entryRef} {...described} accessibilityHint={item.text} accessibilityLabel={item.name} accessibilityRole="menuitem" disabled={item.isOff} style={[styles.row, highlight]} tabIndex={isHighlighted ? 0 : -1} testID={item.testID} onPress={onPick}>
      <View style={[styles.box, { borderColor: colors.border }, item.isOff ? styles.off : null]}>
        <Text style={[styles.label, { color: ink }]}>{item.label}</Text>
      </View>
      <Text nativeID={textId} style={[styles.text, { color: colors.textSecondary }]} testID={`${item.testID}-text`}>{item.text}</Text>
    </Pressable>
  );
};
