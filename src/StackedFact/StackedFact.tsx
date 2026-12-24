import React from 'react';

import { StyleSheet, View, type TextStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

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
  sentenceFact: { gap: 0 },
  sentenceLabel: { fontSize: 13, fontWeight: '400', letterSpacing: 0, textTransform: 'none' },
  sentenceBody: { fontSize: 14, fontWeight: '600' },
});

export interface StackedFactProps {
  label: string;
  value: React.ReactNode;
  testID: string;
  shared?: boolean;
  full?: boolean;
  standalone?: boolean;
  /** `sentence`: a plain 13 px label close above a bold 14 px value, instead of small capitals. */
  look?: 'capitals' | 'sentence';
}

/** A label-above-value fact; full gives it a line of its own; standalone sizes it to its content in a box of its own. */
export const StackedFact = ({ label, value, testID, shared = false, full = false, standalone = false, look = 'capitals' }: StackedFactProps): React.ReactElement => {
  const { theme } = useUi();
  const sentence = look === 'sentence';
  return (
    <View style={[styles.fact, shared ? styles.shared : null, full ? styles.full : null, standalone ? styles.standalone : null, sentence ? styles.sentenceFact : null]} testID={testID}>
      <Text style={[styles.label, sentence ? styles.sentenceLabel : null, LABEL_WRAP, { color: theme.colors.textSecondary }]} testID={`${testID}-label`}>{label}</Text>
      {typeof value === 'string' ? <Text style={[styles.body, sentence ? styles.sentenceBody : null, { color: theme.colors.text }]}>{value}</Text> : value}
    </View>
  );
};
