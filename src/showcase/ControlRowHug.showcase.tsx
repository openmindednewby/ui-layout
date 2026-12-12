import React from 'react';

import { Text, View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { InlineBanner } from '../InlineBanner/InlineBanner';

const ROW_W = 360;
const STACK_GAP = 12;

export interface ControlRowHugShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: rows hug 32 px controls with 4/8 padding, actions 12 px apart, the head keeps a 44 px hit. */
export const ControlRowHugShowcase = ({ theme }: ControlRowHugShowcaseProps): React.ReactElement => {
  const colors = { surface: theme.colors.surface, border: theme.colors.border, edge: theme.colors.text, text: theme.colors.text, muted: theme.colors.textSecondary };
  const control = (label: string): React.ReactElement => <Text style={{ color: theme.colors.text }}>{label}</Text>;
  return (
    <View style={{ gap: STACK_GAP, width: ROW_W }}>
      <FlowCheckRow colors={colors} status={control('Passed')} testID="showcase-row-hug-status" title="Document" onPress={(): void => undefined} />
      <FlowCheckRow actions={<>{control('Run again')}{control('Open in viewer')}</>} colors={colors} status={control('Needs review')} testID="showcase-row-hug-actions" title="Screening" />
      <InlineBanner testID="showcase-row-hug-banner" title="showcase.rowHug.banner" />
    </View>
  );
};
