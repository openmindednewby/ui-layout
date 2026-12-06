import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ChipOverflow } from '../SectionIndexLayout/ChipOverflow';
import { UnderlineTabs } from '../Tabs/UnderlineTabs';

const STRIP_WIDTH = 280;
const TABS = ['events', 'flowTree', 'workflowRuns', 'webhooks', 'auditLog'].map((key) => ({ key, label: `showcase.tabs.${key}`, testID: `underline-tabs-wrap-${key}` }));

export interface UnderlineTabsWrapShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: underline tabs with `chipOverflow` Wrap on a narrow strip wrap onto a second row. */
export const UnderlineTabsWrapShowcase = ({ theme }: UnderlineTabsWrapShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ width: STRIP_WIDTH }}>
      <UnderlineTabs accessibilityLabel="showcase.tabs.label" activeKey="events" chipOverflow={ChipOverflow.Wrap} tabs={TABS} testID="underline-tabs-wrap" onChange={() => undefined} />
    </View>
  </UiProvider>
);
