import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { AppText } from '../AppText/AppText';
import { TextKind } from '../AppText/TextKind';

const GAP = 12;
const PAD_H = 16;
const PAD_V = 10;
const NOTES_GAP = 2;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: GAP, paddingHorizontal: PAD_H, paddingVertical: PAD_V, borderTopWidth: 1 },
  first: { borderTopWidth: 0 },
  grow: { flex: 1, minWidth: 0, gap: NOTES_GAP },
  value: { flexShrink: 0, textAlign: 'right' },
  valueColumn: { flex: 1, minWidth: 0, textAlign: 'left' },
  labelColumn: { flexShrink: 0, gap: NOTES_GAP },
});

export interface FactRowProps {
  label: string;
  value: string;
  first?: boolean;
  testID?: string;
  labelWidth?: number;
  children?: React.ReactNode;
}

/** One FactCard row: a strong label with optional notes and its value on the right; `labelWidth` puts values left in one column. */
export const FactRow = ({ label, value, first = false, testID, labelWidth, children }: FactRowProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View style={[styles.row, { borderColor: theme.colors.border }, first && styles.first]} testID={testID}>
      <View style={labelWidth === undefined ? styles.grow : [styles.labelColumn, { width: labelWidth }]} testID={testID === undefined ? undefined : `${testID}-label`}>
        <AppText kind={TextKind.Strong}>{label}</AppText>
        {children}
      </View>
      <AppText style={labelWidth === undefined ? styles.value : styles.valueColumn} testID={testID === undefined ? undefined : `${testID}-value`}>{value}</AppText>
    </View>
  );
};

export default FactRow;
