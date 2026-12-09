import React from 'react';

import { Text, View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { FlowResultCard } from '../FlowStep/FlowResultCard';

const NARROW_W = 340;
const RESULT_W = 330;

export interface FlowCardsStackedShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a FlowChart in a column too narrow for steps beside the result, so it stacks; the first row has actions and a long reason. */
export const FlowCardsStackedShowcase = ({ theme }: FlowCardsStackedShowcaseProps): React.ReactElement => {
  const base = { surface: theme.colors.surface, border: theme.colors.border, text: theme.colors.text, muted: theme.colors.textSecondary };
  const pill = (label: string): React.ReactElement => <Text style={{ color: theme.colors.textSecondary }}>{label}</Text>;
  const steps = [
    <FlowCheckRow key="a" waiting actions={pill('Review')} colors={{ ...base, edge: theme.colors.text }} reason="Three possible matches wait for a decision before the check can settle" status={pill('Needs review')} testID="flow-cards-stacked-waiting" title="Screening" />,
    <FlowCheckRow key="b" colors={{ ...base, edge: theme.colors.textSecondary }} meta="Latest run 18:20" status={pill('Passed')} testID="flow-cards-stacked-settled" title="Document" />,
  ];
  const result = <FlowResultCard colors={base} label="Result" reason="The check waits for a review" status={pill('Open')} testID="flow-cards-stacked-result-card" title="Applicant result" />;
  return (
    <View style={{ width: NARROW_W }}>
      <FlowChart pathFirst wide colors={{ line: theme.colors.textSecondary, path: theme.colors.text }} result={result} resultWidth={RESULT_W} steps={steps} testID="flow-cards-stacked" />
    </View>
  );
};
