import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';
import { useReducedMotion } from '@dloizides/rn-web-hooks';

import { tabSelectedProps } from './tabSelectedProps';
import { StepTabsSurround, isPillChip, isTileChip } from './StepTabsLook';
import { stepCirclePaintOf, stepIconOf } from './stepCircle';
import type { StepCirclePaint } from './stepCircle';
import { StepTabsPill } from './StepTabsPill';
import { stuckTransitionOf } from './stuckTransition';
import { useActiveStepScroll } from './useActiveStepScroll';
import type { StepTabsLook, StepTabsLookText } from './StepTabsLook';

const CIRCLE = 44;
const BADGE = 18;
const BADGE_OFFSET = -4;
const LABEL_SIZE = 12;
const BAR = 2;
const CAPTION_SIZE = 10;
const CAPTION_OPACITY = 0.7;
const CAPTION_GAP = 6;
const TILE_HEIGHT = 32;
const TILE_RADIUS = 10;
const TILE_GAP = 2;

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexGrow: 1, justifyContent: 'space-between' },
  step: { alignItems: 'center', flexBasis: 'auto', flexGrow: 1, flexShrink: 0, gap: 4, minHeight: CIRCLE, minWidth: CIRCLE, paddingVertical: 2 },
  spaced: { paddingHorizontal: CAPTION_GAP },
  circle: { alignItems: 'center', borderRadius: CIRCLE / 2, borderWidth: 2, height: CIRCLE, justifyContent: 'center', width: CIRCLE },
  badge: { alignItems: 'center', borderRadius: BADGE / 2, borderWidth: 2, bottom: BADGE_OFFSET, height: BADGE, justifyContent: 'center', position: 'absolute', right: BADGE_OFFSET, width: BADGE },
  label: { flexShrink: 0, fontSize: LABEL_SIZE, textAlign: 'center' },
  caption: { fontSize: CAPTION_SIZE, opacity: CAPTION_OPACITY, textAlign: 'center' },
  active: { fontWeight: '700' },
  bar: { alignSelf: 'stretch', height: BAR },
  tile: { alignItems: 'center', borderRadius: TILE_RADIUS, borderWidth: 2, height: TILE_HEIGHT, justifyContent: 'center', width: CIRCLE },
  tileStep: { justifyContent: 'center' },
  tileChips: { gap: TILE_GAP },
});

const labelWeightOf = (text: StepTabsLookText | undefined): { fontWeight: StepTabsLookText['labelWeight'] } | null => (text?.labelWeight === undefined ? null : { fontWeight: text.labelWeight });

const captionTextOf = (text: StepTabsLookText | undefined, labelColor: string): { color: string; fontSize?: number; opacity?: number } => (text?.captionColor === undefined ? { color: labelColor, fontSize: text?.captionSize } : { color: text.captionColor, fontSize: text.captionSize, opacity: 1 });

export interface StepTabColors {
  fill: string;
  ring: string;
  badgeFill?: string;
  badgeRing?: string;
}

export interface StepTab {
  key: string;
  label: string;
  icon: React.ReactNode | ((ink: string) => React.ReactNode);
  badge?: React.ReactNode;
  caption?: string;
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
  look?: StepTabsLook;
}

interface StepProps {
  text?: StepTabsLookText;
  tab: StepTab;
  active: boolean;
  compact: boolean;
  tile: boolean;
  paint: StepCirclePaint;
  activeRingColor: string;
  labelColor: string;
  onChange: (key: string) => void;
  onLayout?: (event: LayoutChangeEvent) => void;
}

const stepStyleOf = (compact: boolean, tile: boolean): StyleProp<ViewStyle> => {
  if (tile) return [styles.step, styles.tileStep];
  return compact ? styles.step : [styles.step, styles.spaced];
};

const Step = ({ tab, active, compact, tile, paint, activeRingColor, labelColor, text, onChange, onLayout }: StepProps): React.ReactElement => (
  <Pressable accessibilityHint={tab.accessibilityHint} accessibilityLabel={tab.accessibilityLabel} accessibilityRole="tab" {...tabSelectedProps(active)} style={stepStyleOf(compact, tile)} testID={tab.testID} onLayout={onLayout} onPress={() => onChange(tab.key)}>
    <View style={[tile ? styles.tile : styles.circle, paint]} testID={`${tab.testID}-circle`}>
      {stepIconOf(tab, labelColor)}
      {tab.badge === undefined ? null : <View style={[styles.badge, { backgroundColor: tab.colors.badgeFill, borderColor: tab.colors.badgeRing }]} testID={`${tab.testID}-badge`}>{tab.badge}</View>}
    </View>
    {compact ? null : <Text style={[styles.label, active ? styles.active : null, labelWeightOf(text), { color: labelColor }]} testID={`${tab.testID}-label`}>{tab.label}</Text>}
    {compact || tab.caption === undefined ? null : <Text numberOfLines={1} style={[styles.caption, captionTextOf(text, labelColor)]} testID={`${tab.testID}-caption`}>{tab.caption}</Text>}
    {compact && active && !tile ? <View style={[styles.bar, { backgroundColor: activeRingColor }]} testID={`${tab.testID}-bar`} /> : null}
  </Pressable>
);

/** Round icon steps as a tab list; compact drops the labels to 44 px chips, 44x32 tiles or inline labelled pills in a sideways-scrolling row that keeps the selected step in view. */
export const StepTabs = ({ tabs, activeKey, activeRingColor, labelColor, compact, onChange, accessibilityLabel, accessibilityHint, testID, look }: StepTabsProps): React.ReactElement => {
  const pill = compact && isPillChip(look);
  const tile = compact && isTileChip(look);
  const scroll = useActiveStepScroll(compact, activeKey);
  const motion = stuckTransitionOf(compact, useReducedMotion());
  const steps = tabs.map((tab) => pill
    ? <StepTabsPill key={tab.key} active={tab.key === activeKey} activeRingColor={activeRingColor} labelColor={labelColor} tab={tab} onChange={onChange} onLayout={scroll.onStepLayout(tab.key)} />
    : <Step key={tab.key} active={tab.key === activeKey} activeRingColor={activeRingColor} compact={compact} labelColor={labelColor} tile={tile} paint={stepCirclePaintOf({ tab, active: tab.key === activeKey, activeRingColor, look })} text={look?.text} tab={tab} onChange={onChange} onLayout={scroll.onStepLayout(tab.key)} />);
  const row = <ScrollView ref={scroll.ref} horizontal accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="tablist" contentContainerStyle={tile ? [styles.chips, styles.tileChips] : styles.chips} showsHorizontalScrollIndicator={false} testID={testID}>{steps}</ScrollView>;
  return <StepTabsSurround look={look} motion={motion} stuck={compact} testID={testID}>{row}</StepTabsSurround>;
};
