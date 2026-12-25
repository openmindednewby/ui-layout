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
const FILL_HEIGHT = 32;
const BAR = 2;

const styles = StyleSheet.create({
  pill: { justifyContent: 'center', minHeight: MIN_TARGET, minWidth: MIN_TARGET },
  fill: { alignItems: 'center', borderBottomWidth: BAR, borderRadius: RADIUS, flexDirection: 'row', gap: 6, height: FILL_HEIGHT, paddingHorizontal: 12 },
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

/** One compact step as an inline pill: icon, status badge and label; the selected pill draws a 32 px fill with a bar under it inside a 44 px hit box. */
export const StepTabsPill = ({ tab, active, activeRingColor, labelColor, onChange, onLayout }: PillProps): React.ReactElement => (
  <Pressable accessibilityHint={tab.accessibilityHint} accessibilityLabel={tab.accessibilityLabel} accessibilityRole="tab" {...tabSelectedProps(active)} style={styles.pill} testID={tab.testID} onLayout={onLayout} onPress={() => onChange(tab.key)}>
    <View style={[styles.fill, { backgroundColor: active ? tab.colors.fill : 'transparent', borderBottomColor: active ? activeRingColor : 'transparent' }]} testID={`${tab.testID}-fill`}>
      {stepIconOf(tab, labelColor)}
      {tab.badge === undefined ? null : <View style={[styles.badge, { backgroundColor: tab.colors.badgeFill, borderColor: tab.colors.badgeRing }]} testID={`${tab.testID}-badge`}>{tab.badge}</View>}
      <Text numberOfLines={1} style={[styles.label, active ? styles.active : null, { color: labelColor }]} testID={`${tab.testID}-label`}>{tab.label}</Text>
    </View>
  </Pressable>
);
