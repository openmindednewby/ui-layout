import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { DecisionBars } from '../DecisionBars/DecisionBars';
import { MiniFlowChart } from '../MiniFlowChart/MiniFlowChart';
import { SectionChips } from '../SectionIndexLayout/SectionChips';
import { TabsVariant } from '../Tabs/TabsVariant';
import { UnderlineTabs } from '../Tabs/UnderlineTabs';
import { TimeRailRow } from '../TimeRailRow/TimeRailRow';

const PHONE_COLUMN = 328;
const GAP = 16;
const LOOK_GAP = 32;
const NARROW_TIME = 40;
const SECTIONS = ['all', 'status', 'files'].map((key) => ({ key, title: key, content: null }));
const TABS = ['events', 'runs', 'webhooks', 'audit', 'attempts'].map((key) => ({ key, label: key, testID: `history-look-tab-${key}` }));
const noop = (): void => undefined;

export interface HistoryLookShowcaseProps {
  theme: UiTheme;
}

const Parts = ({ theme, tinted }: { theme: UiTheme; tinted: boolean }): React.ReactElement => {
  const ok = theme.semantic?.success;
  const warn = theme.semantic?.warning;
  const info = theme.semantic?.info;
  const line = theme.colors.border;
  const steps = [
    { key: 'a', label: 'first', color: ok?.['500'] ?? line, fill: ok?.['100'], changed: false },
    { key: 'b', label: 'second', color: warn?.['500'] ?? line, fill: warn?.['100'], changed: true },
  ];
  const bars = steps.map((step) => ({ ...step, word: 'state', fill: tinted ? step.fill : undefined }));
  const result = { key: 'result', label: 'result', color: warn?.['700'] ?? theme.colors.text, fill: warn?.['100'], changed: false };
  return (
    <View style={{ gap: GAP }}>
      <UnderlineTabs accessibilityLabel="showcase.tabs" activeKey="events" tabs={TABS} variant={tinted ? TabsVariant.UnderlineLight : TabsVariant.Underline} onChange={noop} />
      <SectionChips dense pill small activeColor={info?.['100']} activeKey="all" activeTextColor={theme.colors.text} groupLabel="showcase.chips" itemHint="showcase.chipsHint" look={tinted ? { activeRing: info?.['500'], restFill: line } : undefined} sections={SECTIONS} testID={`history-look-chips-${tinted ? 'filled' : 'default'}`} onSelect={noop} />
      <TimeRailRow rail={null} time="09:20" timeWidth={tinted ? NARROW_TIME : undefined}>
        <MiniFlowChart framed accessibilityLabel="showcase.chart" outline={theme.colors.text} result={result} steps={steps} testID={`history-look-${tinted ? 'tinted' : 'default'}`} tinted={tinted} />
      </TimeRailRow>
      <DecisionBars accessibilityHint="showcase.barsHint" accessibilityLabel="showcase.bars" bars={bars} resultCaption="caption" resultValue="value" stacked={tinted} />
    </View>
  );
};

/** Showcase story: the history parts in their default look, then in the opt-in filled and tinted look. */
export const HistoryLookShowcase = ({ theme }: HistoryLookShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: LOOK_GAP, width: PHONE_COLUMN }}>
      <Parts theme={theme} tinted={false} />
      <Parts tinted theme={theme} />
    </View>
  </UiProvider>
);
