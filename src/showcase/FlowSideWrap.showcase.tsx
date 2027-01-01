import React from 'react';

import { Text, View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowCheckRow } from '../FlowStep/FlowCheckRow';

const NARROW_W = 360;
const ROW_GAP = 8;
const WRAP_ACTIONS = ['Decide', 'Open file', 'Latest run', 'Rerun', 'History'];

export interface FlowSideWrapShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: side check rows at 360 px; the row whose actions wrap lines its title and pill up with the first action line, the one-line row stays centred. */
export const FlowSideWrapShowcase = ({ theme }: FlowSideWrapShowcaseProps): React.ReactElement => {
  const colors = { surface: theme.colors.surface, border: theme.colors.border, edge: theme.colors.text, text: theme.colors.text, muted: theme.colors.textSecondary };
  const pill = (label: string): React.ReactElement => <Text key={label} style={{ color: theme.colors.textSecondary }}>{label}</Text>;
  return (
    <View style={{ gap: ROW_GAP, width: NARROW_W }}>
      <FlowCheckRow side actions={<>{WRAP_ACTIONS.map(pill)}</>} colors={colors} reason="Matches wait for a decision" status={pill('Needs review')} testID="flow-side-wrap-wrapped" title="Screening" />
      <FlowCheckRow side actions={pill('Decide')} colors={colors} reason="Matches wait for a decision" status={pill('Needs review')} testID="flow-side-wrap-one-line" title="Screening" />
    </View>
  );
};
