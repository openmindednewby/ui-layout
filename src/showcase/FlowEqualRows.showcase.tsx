import React from 'react';

import { Text, View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { FlowResultCard } from '../FlowStep/FlowResultCard';

const WIDE_W = 900;
const RESULT_W = 330;

export interface FlowEqualRowsShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a wide FlowChart with `equalRows`, rows padded 4/8 at the tallest row's height, into a result card padded 10. */
export const FlowEqualRowsShowcase = ({ theme }: FlowEqualRowsShowcaseProps): React.ReactElement => {
  const base = { surface: theme.colors.surface, border: theme.colors.border, text: theme.colors.text, muted: theme.colors.textSecondary };
  const pill = (label: string): React.ReactElement => <Text style={{ color: theme.colors.textSecondary }}>{label}</Text>;
  const steps = [
    <FlowCheckRow key="a" waiting colors={{ ...base, edge: theme.colors.text, tint: theme.colors.surfaceElevated }} reason="Three possible matches wait for a decision before the check can settle" status={pill('Needs review')} testID="flow-equal-rows-waiting" title="Screening" />,
    <FlowCheckRow key="b" colors={{ ...base, edge: theme.colors.textSecondary }} status={pill('Passed')} testID="flow-equal-rows-short" title="Document" />,
    <FlowCheckRow key="c" colors={{ ...base, edge: theme.colors.border }} meta="Not run" status={pill('Not run')} testID="flow-equal-rows-idle" title="Liveness" />,
  ];
  const result = <FlowResultCard colors={base} label="Result" reason="The check waits for a review" status={pill('Open')} testID="flow-equal-rows-result-card" title="Applicant result" />;
  return (
    <View style={{ width: WIDE_W }}>
      <FlowChart equalRows pathFirst wide colors={{ line: theme.colors.textSecondary, path: theme.colors.text }} result={result} resultWidth={RESULT_W} steps={steps} testID="flow-equal-rows" />
    </View>
  );
};
