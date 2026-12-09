import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ChipOverflow } from '../SectionIndexLayout/ChipOverflow';
import { TabsVariant } from '../Tabs/TabsVariant';
import { UnderlineTabs } from '../Tabs/UnderlineTabs';

const PHONE_COLUMN = 336;
const SECTION_GAP = 24;
const TABS = ['events', 'workflowRuns', 'webhooks', 'auditLog'].map((key, index) => ({ key, label: `showcase.tabs.${key}`, count: index + 1, testID: `chip-tabs-compact-${key}` }));

export interface ChipTabsCompactShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the regular chip row above the compact chip row (32 px pills, 12 px text, 44 px hit boxes) in a 336 px phone column. */
export const ChipTabsCompactShowcase = ({ theme }: ChipTabsCompactShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: SECTION_GAP, width: PHONE_COLUMN }}>
      <UnderlineTabs accessibilityLabel="showcase.tabs.label" activeKey="events" chipOverflow={ChipOverflow.Wrap} tabs={TABS} testID="chip-tabs-regular" variant={TabsVariant.Chips} onChange={() => undefined} />
      <UnderlineTabs accessibilityLabel="showcase.tabs.label" activeKey="events" chipOverflow={ChipOverflow.Wrap} tabs={TABS} testID="chip-tabs-compact" variant={TabsVariant.ChipsCompact} onChange={() => undefined} />
    </View>
  </UiProvider>
);
