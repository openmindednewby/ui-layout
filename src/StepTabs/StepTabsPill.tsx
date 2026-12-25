import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { tabSelectedProps } from './tabSelectedProps';
import type { StepTab } from './StepTabs';
import { stepIconOf } from './stepCircle';

const MIN_TARGET = 44;
const BADGE = 18;
const LABEL_SIZE = 13;
const RADIUS = 10;
const BAR = 2;

const styles = StyleSheet.create({
  pill: { alignItems: 'center', borderBottomWidth: BAR, borderRadius: RADIUS, flexDirection: 'row', gap: 6, minHeight: MIN_TARGET, minWidth: MIN_TARGET, paddingHorizontal: 12 },
  badge: { alignItems: 'center', borderRadius: BADGE / 2, borderWidth: 2, height: BADGE, justifyContent: 'center', width: BADGE },
  label: { fontSize: LABEL_SIZE },
  active: { fontWeight: '700' },
});

interface PillProps {
  tab: StepTab;
  active: boolean;
  activeRingColor: string;
  labelColor: string;
  onChange: (key: string) => void;
  onLayout?: (event: LayoutChangeEvent) => void;
}

/** One compact step as an inline pill: icon, status badge and label; the selected pill is filled with a bar under it. */
export const StepTabsPill = ({ tab, active, activeRingColor, labelColor, onChange, onLayout }: PillProps): React.ReactElement => (
  <Pressable accessibilityHint={tab.accessibilityHint} accessibilityLabel={tab.accessibilityLabel} accessibilityRole="tab" {...tabSelectedProps(active)} style={[styles.pill, { backgroundColor: active ? tab.colors.fill : 'transparent', borderBottomColor: active ? activeRingColor : 'transparent' }]} testID={tab.testID} onLayout={onLayout} onPress={() => onChange(tab.key)}>
    {stepIconOf(tab, labelColor)}
    {tab.badge === undefined ? null : <View style={[styles.badge, { backgroundColor: tab.colors.badgeFill, borderColor: tab.colors.badgeRing }]} testID={`${tab.testID}-badge`}>{tab.badge}</View>}
    <Text numberOfLines={1} style={[styles.label, active ? styles.active : null, { color: labelColor }]} testID={`${tab.testID}-label`}>{tab.label}</Text>
  </Pressable>
);
