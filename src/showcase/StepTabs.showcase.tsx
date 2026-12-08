import React, { useState } from 'react';
import { View } from 'react-native';

import { StepTabs } from '../StepTabs/StepTabs';
import type { StepTab } from '../StepTabs/StepTabs';

const PHONE_COLUMN = 328;
const SECTION_GAP = 24;
const ACTIVE_RING = '#1f5fbf';
const LABEL_INK = '#1c2230';
const COLORS = { fill: '#eef0f4', ring: '#c9ced8', badgeFill: '#3c4452', badgeRing: '#ffffff' };
const KEYS = ['showcase.stepTabs.overview', 'showcase.stepTabs.one', 'showcase.stepTabs.two', 'showcase.stepTabs.three', 'showcase.stepTabs.four', 'showcase.stepTabs.five', 'showcase.stepTabs.activity'];
const hasBadge = (index: number): boolean => index > 0 && index < KEYS.length - 1;
const TABS: StepTab[] = KEYS.map((key, index) => ({ key, label: key, icon: null, badge: hasBadge(index) ? <View /> : undefined, colors: COLORS, accessibilityLabel: key, accessibilityHint: key, testID: `showcase-step-${index}` }));

/** Showcase story: seven round steps in a phone column, labelled and then compact. */
export const StepTabsShowcase = (): React.ReactElement => {
  const [active, setActive] = useState<string>(KEYS[1] ?? '');
  return (
    <View style={{ gap: SECTION_GAP, width: PHONE_COLUMN }}>
      <StepTabs accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} compact={false} labelColor={LABEL_INK} tabs={TABS} testID="step-tabs-full" onChange={setActive} />
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} tabs={TABS} testID="step-tabs-compact" onChange={setActive} />
    </View>
  );
};
