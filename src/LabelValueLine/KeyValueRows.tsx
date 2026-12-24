import React from 'react';

import { StyleSheet, View, type TextStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const DEFAULT_LABEL_WIDTH = 140;
const VALUE_WRAP = { overflowWrap: 'anywhere' } as unknown as TextStyle;

export interface KeyValueRow {
  key: string;
  label: string;
  value: string;
}

/** Horizontal alignment of the value column. */
export type KeyValueAlign = 'left' | 'right';

export interface KeyValueRowsProps {
  rows: readonly KeyValueRow[];
  testID?: string;
  labelWidth?: number;
  /** Space between rows in px; set, it replaces the default 2 px row padding. */
  rowGap?: number;
  /** `right` right-aligns each value in the width left after the label. Default `left`. */
  valueAlign?: KeyValueAlign;
  /** Line height of label and value in px; omitted keeps the font's own. */
  lineHeight?: number;
}

const styles = StyleSheet.create({
  label: { fontSize: 13 },
  row: { columnGap: 12, flexDirection: 'row', paddingVertical: 2 },
  rowTight: { paddingVertical: 0 },
  value: { flexShrink: 1, fontSize: 13, minWidth: 0 },
  valueRight: { flexGrow: 1, textAlign: 'right' },
});

/** Labelled values in two aligned columns, one row per fact; each row is `${testID}-${key}`, its value `${testID}-${key}-value`. */
export const KeyValueRows = ({ rows, testID, labelWidth = DEFAULT_LABEL_WIDTH, rowGap, valueAlign = 'left', lineHeight }: KeyValueRowsProps): React.ReactElement => {
  const { theme } = useUi();
  const rowStyle = rowGap === undefined ? styles.row : [styles.row, styles.rowTight];
  const lead = lineHeight === undefined ? undefined : { lineHeight };
  const valueStyle = [styles.value, VALUE_WRAP, valueAlign === 'right' ? styles.valueRight : undefined, lead, { color: theme.colors.text }];
  const rowId = (key: string): string | undefined => (testID === undefined ? undefined : `${testID}-${key}`);
  return (
    <View style={rowGap === undefined ? undefined : { rowGap }} testID={testID}>
      {rows.map((row) => (
        <View key={row.key} style={rowStyle} testID={rowId(row.key)}>
          <Text style={[styles.label, lead, { color: theme.colors.textSecondary, width: labelWidth }]}>{row.label}</Text>
          <Text style={valueStyle} testID={testID === undefined ? undefined : `${testID}-${row.key}-value`}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
};
