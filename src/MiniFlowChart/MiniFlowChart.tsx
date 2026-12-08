import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import type { ViewProps } from 'react-native';

export interface MiniFlowStep {
  key: string;
  label: string;
  color: string;
  changed: boolean;
}

export interface MiniFlowChartProps {
  steps: readonly MiniFlowStep[];
  result: MiniFlowStep;
  accessibilityLabel: string;
  outline?: string;
  textColor?: string;
  large?: boolean;
  testID?: string;
}

interface BarProps {
  step: MiniFlowStep;
  outline: string;
  textColor: string;
  large: boolean;
}

const styles = StyleSheet.create({
  bar: { alignItems: 'center', borderRadius: 3, flexDirection: 'row', gap: 4, paddingHorizontal: 5, paddingVertical: 2 },
  barChanged: { borderWidth: 1, paddingHorizontal: 4, paddingVertical: 1 },
  barLarge: { paddingHorizontal: 8, paddingVertical: 4 },
  bars: { flexShrink: 1, gap: 2 },
  chart: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  dot: { borderRadius: 3, height: 6, width: 6 },
  label: { fontSize: 10 },
  labelLarge: { fontSize: 13 },
  link: { height: 1, width: 10 },
  result: { borderRadius: 4, borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2 },
});

const changedMark = (changed: boolean): ViewProps => ({ dataSet: { changed: String(changed) } }) as ViewProps;

const Bar = ({ step, outline, textColor, large }: BarProps): React.ReactElement => (
  <View {...changedMark(step.changed)} style={[styles.bar, step.changed ? [styles.barChanged, { borderColor: outline }] : null, large ? styles.barLarge : null]}>
    <View style={[styles.dot, { backgroundColor: step.color }]} />
    <Text numberOfLines={1} style={[large ? styles.labelLarge : styles.label, { color: textColor }]}>{step.label}</Text>
  </View>
);

/** A shrunk decision chart: state bars feeding a result box, the changed bar or result outlined. */
export const MiniFlowChart = ({ steps, result, accessibilityLabel, outline, textColor, large = false, testID }: MiniFlowChartProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const edge = outline ?? colors.text;
  const ink = textColor ?? colors.textSecondary;
  return (
    <View accessibilityLabel={accessibilityLabel} accessible style={styles.chart} testID={testID}>
      <View style={styles.bars}>{steps.map((step) => <Bar key={step.key} large={large} outline={edge} step={step} textColor={ink} />)}</View>
      <View style={[styles.link, { backgroundColor: edge }]} />
      <View {...changedMark(result.changed)} style={[styles.result, { borderColor: result.changed ? edge : result.color }]}>
        <Text style={[large ? styles.labelLarge : styles.label, { color: result.color }]}>{result.label}</Text>
      </View>
    </View>
  );
};
