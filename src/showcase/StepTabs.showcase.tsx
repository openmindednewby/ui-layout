import React, { useState } from 'react';
import { View, Text } from 'react-native';

import { StepTabs } from '../StepTabs/StepTabs';
import type { StepTab } from '../StepTabs/StepTabs';
import { StepTabsChip } from '../StepTabs/StepTabsChip';
import { StepTabsMarker } from '../StepTabs/StepTabsMarker';
import { StepTabsSurface } from '../StepTabs/StepTabsSurface';

const PHONE_COLUMN = 328;
const SECTION_GAP = 24;
const ACTIVE_RING = '#1f5fbf';
const LABEL_INK = '#1c2230';
const COLORS = { fill: '#eef0f4', ring: '#c9ced8', badgeFill: '#3c4452', badgeRing: '#ffffff' };
const KEYS = ['showcase.stepTabs.overview', 'showcase.stepTabs.one', 'showcase.stepTabs.two', 'showcase.stepTabs.three', 'showcase.stepTabs.four', 'showcase.stepTabs.five', 'showcase.stepTabs.activity'];
const SURFACE = { background: '#ffffff', border: '#dde1e8', shadow: '#0f172a' };
const LOOKS = [StepTabsSurface.Card, StepTabsSurface.Band, StepTabsSurface.CardHeader].map((surface) => ({ surface, marker: StepTabsMarker.Fill, colors: SURFACE, header: null }));
const RING_LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Ring, colors: SURFACE };
const PILL_LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: SURFACE, chip: StepTabsChip.Pill };
const TILE_LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: SURFACE, chip: StepTabsChip.Tile, inset: { top: 2, horizontal: 6, bottom: 2 } };
const INSET_LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: SURFACE, inset: { top: 10, horizontal: 8, bottom: 0 } };
const hasBadge = (index: number): boolean => index > 0 && index < KEYS.length - 1;
const TABS: StepTab[] = KEYS.map((key, index) => ({ key, label: key, icon: null, badge: hasBadge(index) ? <View /> : undefined, caption: index === KEYS.length - 1 ? 'showcase.stepTabs.caption' : undefined, colors: COLORS, accessibilityLabel: key, accessibilityHint: key, testID: `showcase-step-${index}` }));

/** Showcase story: seven round steps in a phone column, labelled with a caption on the last, compact, then in each surround and marker, then as compact pills. */
const SLOT_LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: SURFACE, footer: <Text>showcase.stepTabs.footer</Text>, trailing: <View style={{ height: 44, width: 44 }} /> };

export const StepTabsShowcase = (): React.ReactElement => {
  const [active, setActive] = useState<string>(KEYS[1] ?? '');
  return (
    <View style={{ gap: SECTION_GAP, width: PHONE_COLUMN }}>
      <StepTabs accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} compact={false} labelColor={LABEL_INK} tabs={TABS} testID="step-tabs-full" onChange={setActive} />
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} tabs={TABS} testID="step-tabs-compact" onChange={setActive} />
      {LOOKS.map((look) => <StepTabs key={look.surface} accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} compact={false} labelColor={LABEL_INK} look={look} tabs={TABS} testID={`step-tabs-${look.surface}`} onChange={setActive} />)}
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} look={RING_LOOK} tabs={TABS} testID="step-tabs-ring" onChange={setActive} />
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} look={PILL_LOOK} tabs={TABS} testID="step-tabs-pill" onChange={setActive} />
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} look={TILE_LOOK} tabs={TABS} testID="step-tabs-tile" onChange={setActive} />
      <StepTabs accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} compact={false} labelColor={LABEL_INK} look={INSET_LOOK} tabs={TABS} testID="step-tabs-inset" onChange={setActive} />
      <StepTabs accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} compact={false} labelColor={LABEL_INK} look={SLOT_LOOK} tabs={TABS} testID="step-tabs-footer" onChange={setActive} />
      <StepTabs compact accessibilityHint="showcase.stepTabs.hint" accessibilityLabel="showcase.stepTabs.label" activeKey={active} activeRingColor={ACTIVE_RING} labelColor={LABEL_INK} look={SLOT_LOOK} tabs={TABS} testID="step-tabs-footer-stuck" onChange={setActive} />
    </View>
  );
};
