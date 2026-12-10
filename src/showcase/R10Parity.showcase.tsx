import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { IdChip } from '../CopyableId/IdChip';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { StepTabs } from '../StepTabs/StepTabs';
import { StepTabsMarker } from '../StepTabs/StepTabsMarker';
import { StepTabsSurface } from '../StepTabs/StepTabsSurface';

const GAP = 8;
const KEYS = ['one', 'two', 'three'];

export interface R10ParityShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the outline step marker with neutral glyphs, the side flow row and the filled id chip. */
export const R10ParityShowcase = ({ theme }: R10ParityShowcaseProps): React.ReactElement => {
  const { colors } = theme;
  const look = { surface: StepTabsSurface.Plain, marker: StepTabsMarker.Outline, colors: { background: colors.surface, border: colors.border, shadow: colors.border } };
  const tabs = KEYS.map((key) => ({ key, label: `showcase.step.${key}`, icon: (ink: string) => <View style={{ backgroundColor: ink, borderRadius: 4, height: 8, width: 8 }} />, colors: { fill: colors.surface, ring: colors.border }, accessibilityLabel: key, accessibilityHint: key, testID: `r10-step-${key}` }));
  const rowColors = { surface: colors.surface, border: colors.border, edge: colors.textSecondary, text: colors.text, muted: colors.textSecondary };
  return (
    <UiProvider t={(key) => key} theme={theme}>
      <View style={{ gap: GAP }}>
        <StepTabs accessibilityHint="steps" accessibilityLabel="steps" activeKey="one" activeRingColor={colors.text} compact={false} labelColor={colors.text} look={look} tabs={tabs} testID="r10-steps" onChange={() => undefined} />
        <FlowCheckRow side actions={<View style={{ backgroundColor: colors.border, height: 44, width: 96 }} />} colors={rowColors} meta="showcase.flow.meta" reason="showcase.flow.reason" status={<View />} testID="r10-flow-row" title="showcase.flow.title" />
        <IdChip compact filled accessibilityHint="copy" accessibilityLabel="copy" label="showcase.id.label" testID="r10-id-chip" value="showcase-id-0001" />
      </View>
    </UiProvider>
  );
};
