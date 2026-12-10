import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useA11y } from '@dloizides/a11y';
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
  accessibilityHint?: string;
  outline?: string;
  textColor?: string;
  large?: boolean;
  framed?: boolean;
  testID?: string;
}

interface BarProps {
  step: MiniFlowStep;
  outline: string;
  textColor: string;
  large: boolean;
  framed: boolean;
}

const styles = StyleSheet.create({
  bar: { alignItems: 'center', borderRadius: 3, flexDirection: 'row', gap: 4, paddingHorizontal: 5, paddingVertical: 2 },
  barChanged: { borderWidth: 1, paddingHorizontal: 4, paddingVertical: 1 },
  barLarge: { paddingHorizontal: 8, paddingVertical: 4 },
  bars: { flexShrink: 1, gap: 2 },
  barFramed: { borderLeftWidth: 2, borderRadius: 0, minHeight: 14, paddingHorizontal: 4, paddingVertical: 0 },
  chart: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  frame: { alignSelf: 'flex-start', borderRadius: 6, borderWidth: 1, padding: 4 },
  dot: { borderRadius: 3, height: 6, width: 6 },
  label: { fontSize: 10 },
  labelFramed: { fontWeight: '600' },
  labelLarge: { fontSize: 13 },
  link: { height: 1, width: 10 },
  result: { borderRadius: 4, borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2 },
  resultFramed: { fontSize: 11, fontWeight: '700', maxWidth: 64, textAlign: 'center' },
});

const changedMark = (changed: boolean): ViewProps => ({ dataSet: { changed: String(changed) } }) as ViewProps;

const Bar = ({ step, outline, textColor, large, framed }: BarProps): React.ReactElement => (
  <View {...changedMark(step.changed)} style={[styles.bar, step.changed ? [styles.barChanged, { borderColor: outline }] : null, large ? styles.barLarge : null, framed ? [styles.barFramed, { borderLeftColor: step.color }] : null]}>
    {framed ? null : <View style={[styles.dot, { backgroundColor: step.color }]} />}
    <Text numberOfLines={1} style={[large ? styles.labelLarge : styles.label, framed ? styles.labelFramed : null, { color: textColor }]}>{step.label}</Text>
  </View>
);

const MINI_FLOW_TEST_ID = 'mini-flow-chart';

/** A shrunk decision chart: state bars feeding a result box, the changed bar or result outlined. */
export const MiniFlowChart = ({ steps, result, accessibilityLabel, accessibilityHint, outline, textColor, large = false, framed = false, testID }: MiniFlowChartProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const edge = outline ?? colors.text;
  const ink = textColor ?? colors.textSecondary;
  const { a11yProps, hintNode } = useA11y({ label: accessibilityLabel, hint: accessibilityHint, testID: testID ?? MINI_FLOW_TEST_ID });
  return (
    <View {...a11yProps} accessible style={[styles.chart, framed ? [styles.frame, { backgroundColor: colors.surface, borderColor: colors.border }] : null]} testID={testID}>
      <View style={styles.bars}>{steps.map((step) => <Bar key={step.key} framed={framed} large={large} outline={edge} step={step} textColor={ink} />)}</View>
      <View style={[styles.link, { backgroundColor: edge }]} />
      <View {...changedMark(result.changed)} style={[styles.result, { borderColor: result.changed ? edge : result.color }]}>
        <Text style={[large ? styles.labelLarge : styles.label, framed ? styles.resultFramed : null, { color: result.color }]}>{result.label}</Text>
      </View>
      {hintNode}
    </View>
  );
};
