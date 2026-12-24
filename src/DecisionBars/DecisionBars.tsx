import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

export interface DecisionBar {
  key: string;
  label: string;
  word: string;
  color: string;
  changed?: boolean;
  /** Ground and text colour of a tinted bar; a changed tinted bar is outlined on all four sides. */
  fill?: string;
  ink?: string;
}

export interface DecisionBarsProps {
  bars: readonly DecisionBar[];
  resultCaption: string;
  resultValue: string;
  accessibilityLabel: string;
  accessibilityHint: string;
  /** The result box full width under the bars. */
  stacked?: boolean;
  testID?: string;
}

const RESULT_WIDTH = 92;
const BARS_MIN_WIDTH = 180;

const styles = StyleSheet.create({
  bar: { borderLeftWidth: 4, borderRadius: 4, borderWidth: 1, marginVertical: 2, paddingHorizontal: 8, paddingVertical: 3 },
  bars: { flexBasis: BARS_MIN_WIDTH, flexGrow: 1, minWidth: BARS_MIN_WIDTH },
  barText: { fontSize: 13 },
  label: { fontWeight: '700' },
  result: { alignItems: 'center', borderRadius: 6, borderWidth: 1.5, padding: 6, width: RESULT_WIDTH },
  resultStacked: { width: '100%' },
  resultText: { fontSize: 12, textAlign: 'center' },
  resultValue: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
  wrap: { alignItems: 'center', columnGap: 8, flexDirection: 'row', flexWrap: 'wrap', rowGap: 6 },
});

/** Each check as a bar with a coloured left edge and its state word, beside a boxed result; a changed bar gets a dark outline. */
export const DecisionBars = ({ bars, resultCaption, resultValue, accessibilityLabel, accessibilityHint, stacked = false, testID }: DecisionBarsProps): React.ReactElement => {
  const { theme } = useUi();
  const muted = { color: theme.colors.textSecondary };
  return (
    <View accessible accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} style={styles.wrap} testID={testID}>
      <View style={styles.bars}>
        {bars.map((bar) => (
          <View key={bar.key} style={[styles.bar, { borderColor: bar.changed === true ? theme.colors.text : theme.colors.border, borderLeftColor: bar.changed === true && bar.fill !== undefined ? theme.colors.text : bar.color }, bar.fill === undefined ? null : { backgroundColor: bar.fill }]} testID={testID === undefined ? undefined : `${testID}-${bar.key}`}>
            <Text style={[styles.barText, { color: bar.ink ?? theme.colors.text }]}><Text style={styles.label}>{bar.label}</Text> <Text style={muted}>{bar.word}</Text></Text>
          </View>
        ))}
      </View>
      <View style={[styles.result, stacked ? styles.resultStacked : null, { borderColor: theme.colors.text }]} testID={testID === undefined ? undefined : `${testID}-result`}>
        <Text style={[styles.resultText, { color: theme.colors.text }]}>{resultCaption}</Text>
        <Text style={[styles.resultValue, { color: theme.colors.text }]}>{resultValue}</Text>
      </View>
    </View>
  );
};
