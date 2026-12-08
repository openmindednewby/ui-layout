import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const CIRCLE = 44;
const BADGE = 18;
const BADGE_OFFSET = -4;
const LABEL_SIZE = 12;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  step: { alignItems: 'center', flexBasis: 0, flexGrow: 1, gap: 4, minHeight: CIRCLE, minWidth: CIRCLE, paddingVertical: 2 },
  circle: { alignItems: 'center', borderRadius: CIRCLE / 2, borderWidth: 2, height: CIRCLE, justifyContent: 'center', width: CIRCLE },
  badge: { alignItems: 'center', borderRadius: BADGE / 2, borderWidth: 2, bottom: BADGE_OFFSET, height: BADGE, justifyContent: 'center', position: 'absolute', right: BADGE_OFFSET, width: BADGE },
  label: { fontSize: LABEL_SIZE, textAlign: 'center' },
  active: { fontWeight: '700' },
});

export interface StepTabColors {
  fill: string;
  ring: string;
  badgeFill?: string;
  badgeRing?: string;
}

export interface StepTab {
  key: string;
  label: string;
  icon: React.ReactNode;
  badge?: React.ReactNode;
  colors: StepTabColors;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
}

export interface StepTabsProps {
  tabs: readonly StepTab[];
  activeKey: string;
  activeRingColor: string;
  labelColor: string;
  compact: boolean;
  onChange: (key: string) => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
}

interface StepProps {
  tab: StepTab;
  active: boolean;
  compact: boolean;
  activeRingColor: string;
  labelColor: string;
  onChange: (key: string) => void;
}

const Step = ({ tab, active, compact, activeRingColor, labelColor, onChange }: StepProps): React.ReactElement => (
  <Pressable accessibilityHint={tab.accessibilityHint} accessibilityLabel={tab.accessibilityLabel} accessibilityRole="tab" accessibilityState={{ selected: active }} style={styles.step} testID={tab.testID} onPress={() => onChange(tab.key)}>
    <View style={[styles.circle, { backgroundColor: tab.colors.fill, borderColor: active ? activeRingColor : tab.colors.ring }]}>
      {tab.icon}
      {tab.badge === undefined ? null : <View style={[styles.badge, { backgroundColor: tab.colors.badgeFill, borderColor: tab.colors.badgeRing }]} testID={`${tab.testID}-badge`}>{tab.badge}</View>}
    </View>
    {compact ? null : <Text numberOfLines={1} style={[styles.label, active ? styles.active : null, { color: labelColor }]} testID={`${tab.testID}-label`}>{tab.label}</Text>}
  </Pressable>
);

/** Round icon steps as a tab list; compact drops the labels so each step is a 44 px chip. */
export const StepTabs = ({ tabs, activeKey, activeRingColor, labelColor, compact, onChange, accessibilityLabel, accessibilityHint, testID }: StepTabsProps): React.ReactElement => (
  <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="tablist" style={styles.row} testID={testID}>
    {tabs.map((tab) => <Step key={tab.key} active={tab.key === activeKey} activeRingColor={activeRingColor} compact={compact} labelColor={labelColor} tab={tab} onChange={onChange} />)}
  </View>
);
