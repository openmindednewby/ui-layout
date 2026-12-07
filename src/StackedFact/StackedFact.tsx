import React from 'react';

import { StyleSheet, Text, View, type TextStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const FACT_MIN_WIDTH = 96;
const LABEL_SPACING = 0.5;
const LABEL_WRAP = { overflowWrap: 'anywhere', wordBreak: 'break-word' } as unknown as TextStyle;

const styles = StyleSheet.create({
  fact: { flexBasis: 0, flexGrow: 1, flexShrink: 1, gap: 4, minWidth: FACT_MIN_WIDTH },
  shared: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  full: { flexBasis: '100%' },
  standalone: { flexBasis: 'auto', flexGrow: 0 },
  label: { flexShrink: 1, fontSize: 11, fontWeight: '600', letterSpacing: LABEL_SPACING, minWidth: 0, textTransform: 'uppercase' },
  body: { fontSize: 13 },
});

export interface StackedFactProps {
  label: string;
  value: React.ReactNode;
  testID: string;
  shared?: boolean;
  full?: boolean;
  standalone?: boolean;
}

/** A label-above-value fact; full gives it a line of its own; standalone sizes it to its content in a box of its own. */
export const StackedFact = ({ label, value, testID, shared = false, full = false, standalone = false }: StackedFactProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View style={[styles.fact, shared ? styles.shared : null, full ? styles.full : null, standalone ? styles.standalone : null]} testID={testID}>
      <Text style={[styles.label, LABEL_WRAP, { color: theme.colors.textSecondary }]} testID={`${testID}-label`}>{label}</Text>
      {typeof value === 'string' ? <Text style={[styles.body, { color: theme.colors.text }]}>{value}</Text> : value}
    </View>
  );
};
