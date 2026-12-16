import React from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ChipOverflow } from '../SectionIndexLayout/ChipOverflow';
import { EdgeFadeStrip } from './EdgeFadeStrip';
import { useEdgeFade } from './edgeFade';
import { ChipSize } from './ChipSize';
import { ChipTabItem, UnderlineTabItem } from './TabItems';
import { TabsVariant } from './TabsVariant';
import type { UnderlineTab } from './underlineTabTypes';

export type { UnderlineTab } from './underlineTabTypes';

const DEFAULT_UNDERLINE_STEP = '700';
const SCROLL_THROTTLE_MS = 16;
const CHIP_GAP = 8;
const CHIP_PAD_V = 4;

const styles = StyleSheet.create({
  chipRow: { alignItems: 'center', flexDirection: 'row', gap: CHIP_GAP, paddingVertical: CHIP_PAD_V },
  chipWrap: { flexWrap: 'wrap' },
  lightRow: { gap: 4 },
  strip: { position: 'relative', width: '100%' },
  underlineWrap: { flexDirection: 'row', flexWrap: 'wrap', width: '100%' },
});

export interface UnderlineTabsProps {
  tabs: ReadonlyArray<UnderlineTab>;
  activeKey: string;
  onChange: (key: string) => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  underlineColor?: string;
  fadeColor?: string;
  testID?: string;
  variant?: TabsVariant;
  chipOverflow?: ChipOverflow;
  activeFillColor?: string;
  activeTextColor?: string;
}

/** A full-width tab strip: underline tabs (default) or a pill-chip jump row (`variant` Chips, or ChipsCompact for 32 px pills in 44 px hit boxes), with an optional count per tab; `chipOverflow` Wrap wraps either variant onto more rows. */
export const UnderlineTabs = ({ tabs, activeKey, onChange, accessibilityLabel, accessibilityHint, underlineColor, fadeColor, testID, variant = TabsVariant.Underline, chipOverflow = ChipOverflow.Scroll, activeFillColor, activeTextColor }: UnderlineTabsProps): React.ReactElement => {
  const { theme } = useUi();
  const underline = underlineColor ?? theme.palette.primary[DEFAULT_UNDERLINE_STEP];
  const fade = useEdgeFade();
  const chips = variant === TabsVariant.Chips || variant === TabsVariant.ChipsCompact;
  const chipSize = variant === TabsVariant.ChipsCompact ? ChipSize.Compact : ChipSize.Regular;
  const light = variant === TabsVariant.UnderlineLight;
  const items = tabs.map((tab) => {
    const item = { tab, selected: tab.key === activeKey, onChange, activeText: activeTextColor };
    return chips ? <ChipTabItem key={tab.key} {...item} activeFill={activeFillColor} size={chipSize} /> : <UnderlineTabItem key={tab.key} {...item} light={light} underline={underline} />;
  });
  const border = { borderBottomColor: theme.colors.border, borderBottomWidth: 1 };
  if (chipOverflow === ChipOverflow.Wrap) {
    return (
      <View accessibilityHint={accessibilityHint} accessibilityRole="tablist" aria-label={accessibilityLabel} style={chips ? [styles.chipRow, styles.chipWrap] : [styles.underlineWrap, border]} testID={testID}>
        {items}
      </View>
    );
  }
  const stripStyle = chips ? styles.strip : [styles.strip, border];
  return (
    <View style={stripStyle} testID={testID}>
      <ScrollView horizontal accessibilityHint={accessibilityHint} accessibilityRole="tablist" aria-label={accessibilityLabel} contentContainerStyle={[chips ? styles.chipRow : null, light ? styles.lightRow : null]} scrollEventThrottle={SCROLL_THROTTLE_MS} showsHorizontalScrollIndicator={false} onContentSizeChange={fade.onContentSizeChange} onLayout={fade.onLayout} onScroll={fade.onScroll}>
        {items}
      </ScrollView>
      {fade.visible ? <EdgeFadeStrip color={fadeColor ?? theme.colors.background} /> : null}
    </View>
  );
};

export default UnderlineTabs;
