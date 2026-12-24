import React from 'react';

import { Text, View } from 'react-native';

import { UiProvider, useUi } from '@dloizides/ui-feedback';
import { SvgIcon } from '@dloizides/ui-icons';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { FlowResultCard } from '../FlowStep/FlowResultCard';
import { SectionCard } from '../SectionCard/SectionCard';
import { StackedFact } from '../StackedFact/StackedFact';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { StepTrack } from '../StepTrack/StepTrack';
import { StepTrackState } from '../StepTrack/StepTrackState';
import { TimeRailRow } from '../TimeRailRow/TimeRailRow';
import type { FlowChartLook } from '../FlowStep/flowRowLook';

const GAP = 14;
const PAD = 14;
const RESULT_WIDTH = 320;
const FLOW_LOOK: FlowChartLook = { stepGap: 8, row: { detailSize: 'md', evenBorder: true, height: 38, statusFirst: true, titleWidth: 180 } };
const ROUND = { card: 20, panel: 16, row: 12, control: 999, badge: 999 };
const CHECKS = ['check1', 'check2', 'check3'];
const TIMES = ['09:00', '09:45', '11:15'];

const icon = (color: string): React.ReactNode => <SvgIcon color={color} name="clock" size={20} />;

/** Showcase story: a step track of icons, as filled rings and as outlined tiles. */
export const StepTrackIconsShowcase = (): React.ReactElement => {
  const steps = [StepTrackState.Done, StepTrackState.Failed, StepTrackState.Todo].map((state) => ({ detail: `showcase.round.${state}Detail`, icon, key: state, label: `showcase.round.${state}`, state, stateText: `showcase.round.${state}Text` }));
  return (
    <View style={{ gap: GAP }}>
      <StepTrack label="showcase.round.steps" look={{ filled: true }} steps={steps} testID="showcase-step-icons" />
      <StepTrack label="showcase.round.steps" look={{ shape: 'tile' }} steps={steps} testID="showcase-step-tiles" />
    </View>
  );
};

const Flow = ({ wide }: { wide: boolean }): React.ReactElement => {
  const { colors, palette } = useUi().theme;
  const row = { border: colors.border, edge: colors.border, muted: colors.textSecondary, surface: colors.background, text: colors.text };
  const steps = CHECKS.map((key) => <FlowCheckRow key={key} inline actions={<StatusBadge label="showcase.round.passed" testID={`showcase-round-badge-${key}`} />} colors={row} meta={`showcase.round.${key}Detail`} status={icon(colors.text)} testID={`showcase-round-${key}`} title={`showcase.round.${key}`} />);
  const result = <FlowResultCard actions={<Text>showcase.round.action</Text>} colors={{ border: palette.primary['500'], muted: colors.textSecondary, surface: colors.surface, text: colors.text }} look={{ actions: 'bottom', size: 'lg' }} reason="showcase.round.reason" testID="showcase-round-result" title="showcase.round.result" />;
  return <FlowChart equalRows colors={{ line: colors.border, path: palette.primary['500'] }} look={FLOW_LOOK} rail={false} result={result} resultWidth={RESULT_WIDTH} steps={steps} testID="showcase-round-flow" wide={wide} />;
};

/** Showcase story: theme corners on cards, rows and badges, a card with a title band, a titled card with an icon and a card without a title. */
export const RoundCardsShowcase = ({ wide = true }: { wide?: boolean }): React.ReactElement => {
  const { t, theme } = useUi();
  const { colors, palette } = theme;
  const round = { ...theme, radii: ROUND };
  return (
    <UiProvider t={t} theme={round}>
      <View style={{ gap: GAP }}>
        <SectionCard heading={{ band: { ground: colors.text, ink: colors.surface } }} testID="showcase-round-band" title="showcase.round.band"><Flow wide={wide} /></SectionCard>
        <SectionCard heading={{ weight: '600', color: palette.primary['500'], icon: icon(palette.primary['500']) }} look={{ gap: 8, paddingY: 13, titleSize: 'sm' }} testID="showcase-round-next" title="showcase.round.next">
          <View style={{ flexDirection: 'row', gap: PAD }}>
            <StackedFact label="showcase.round.fact1" look="sentence" testID="showcase-round-fact1" value="showcase.round.value1" />
            <StackedFact label="showcase.round.fact2" look="sentence" testID="showcase-round-fact2" value="showcase.round.value2" />
          </View>
          <TimeRailRow look="tight" rail={null} testID="showcase-round-log" time="09:12"><Text>showcase.round.log</Text></TimeRailRow>
        </SectionCard>
        <SectionCard look={{ padding: 'none' }} testID="showcase-round-list">
          {TIMES.map((time, index) => <TimeRailRow key={time} divided={index > 0} look="entry" rail={null} testID={`showcase-round-entry-${index}`} time={time}><Text>showcase.round.entry</Text></TimeRailRow>)}
        </SectionCard>
      </View>
    </UiProvider>
  );
};
