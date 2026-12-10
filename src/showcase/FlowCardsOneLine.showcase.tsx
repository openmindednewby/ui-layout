import React from 'react';

import { Text, View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { FlowResultCard } from '../FlowStep/FlowResultCard';

const WIDE_W = 900;

export interface FlowCardsOneLineShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: one-line check rows with their actions at the right, and the result as a full-width card under them with no rail. */
export const FlowCardsOneLineShowcase = ({ theme }: FlowCardsOneLineShowcaseProps): React.ReactElement => {
  const base = { surface: theme.colors.surface, border: theme.colors.border, text: theme.colors.text, muted: theme.colors.textSecondary };
  const pill = (label: string): React.ReactElement => <Text style={{ color: theme.colors.textSecondary }}>{label}</Text>;
  const steps = [
    <FlowCheckRow key="a" inline waiting actions={pill('Decide')} colors={{ ...base, edge: theme.colors.text }} reason="Matches wait for a decision" status={pill('Needs review')} testID="flow-cards-one-line-waiting" title="Screening" />,
    <FlowCheckRow key="b" inline actions={pill('Latest run 18:20')} colors={{ ...base, edge: theme.colors.textSecondary }} status={pill('Passed')} testID="flow-cards-one-line-settled" title="Document" />,
  ];
  const result = <FlowResultCard colors={base} label="Result" reason="The check waits for a review" status={pill('Open')} testID="flow-cards-one-line-result-card" title="Applicant result" />;
  return (
    <View style={{ width: WIDE_W }}>
      <FlowChart colors={{ line: theme.colors.textSecondary, path: theme.colors.text }} rail={false} result={result} steps={steps} testID="flow-cards-one-line" wide={false} />
    </View>
  );
};
