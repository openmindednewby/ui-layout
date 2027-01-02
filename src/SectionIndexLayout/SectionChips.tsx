import React from 'react';

import { Pressable, ScrollView, StyleSheet, View, type PressableProps } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';
import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../constants';

import { ChipOverflow } from './ChipOverflow';

import type { SectionChipsLook } from './SectionChipsLook';
import type { SectionIndexEntry } from './types';

const PILL_ROW_INSET = 3;
const DENSE_ROW_GAP = 1;

const styles = StyleSheet.create({
  root: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  scrollRow: { flexDirection: 'row', flexWrap: 'nowrap', gap: 8 },
  label: { fontSize: CHIP_SIZE.fontSize, fontWeight: '600', lineHeight: CHIP_SIZE.lineHeight },
  denseRow: { gap: 6 },
  pillRow: { columnGap: 6, rowGap: DENSE_ROW_GAP, marginVertical: -PILL_ROW_INSET },
  hit: { minHeight: MIN_TARGET_PX, justifyContent: 'center' },
  pill: { minHeight: CHIP_SIZE.height, justifyContent: 'center', paddingHorizontal: CHIP_SIZE.paddingHorizontal, paddingVertical: chipPaddingVertical(true), borderRadius: CHIP_SIZE.radius, borderWidth: CHIP_SIZE.borderWidth },
  filled: { paddingHorizontal: CHIP_SIZE.paddingHorizontal - CHIP_SIZE.borderWidth },
});

function ariaSelected(selected: boolean): PressableProps & { 'aria-selected': boolean } {
  return { 'aria-selected': selected };
}

/** Label colour of a chip at rest or active, preferring the given active text colour. */
export function activeInk(active: boolean, dense: boolean, colors: { background: string; surface: string; text: string }, activeTextColor?: string): string {
  if (!active) return colors.text;
  if (activeTextColor !== undefined) return activeTextColor;
  return dense ? colors.surface : colors.background;
}

export interface SectionChipsProps {
  sections: ReadonlyArray<SectionIndexEntry>;
  activeKey: string;
  groupLabel: string;
  itemHint: string;
  overflow?: ChipOverflow;
  activeColor?: string;
  /** Every chip is the 23 px `CHIP_SIZE` pill inside a 44 px hit box. Dense: 6 px gutter, active label on the surface colour. */
  dense?: boolean;
  /** With dense: wrapped rows sit closer (1 px between hit boxes). */
  pill?: boolean;
  /** Kept for callers; every chip already draws the one 23 px size. */
  small?: boolean;
  activeTextColor?: string;
  look?: SectionChipsLook;
  onSelect: (key: string) => void;
  testID: string;
}

export const SectionChips = ({ sections, activeKey, groupLabel, itemHint, overflow = ChipOverflow.Wrap, activeColor, dense = false, pill = false, activeTextColor, look, onSelect, testID }: SectionChipsProps): React.ReactElement => {
  const { theme } = useUi();
  const { colors } = theme;
  const fill = activeColor ?? colors.text;
  const scroll = overflow === ChipOverflow.Scroll;
  const row = (
    <View accessibilityRole="tablist" accessibilityLabel={groupLabel} style={[scroll ? styles.scrollRow : styles.root, dense && (pill ? styles.pillRow : styles.denseRow)]} testID={`${testID}-chips`}>
      {sections.map((entry) => {
        const active = entry.key === activeKey;
        const ground = active ? fill : (look?.restFill ?? colors.background);
        const edge = look === undefined ? colors.border : ((active ? look.activeRing : undefined) ?? ground);
        const paint = [{ borderColor: edge, backgroundColor: ground }, look === undefined ? null : styles.filled];
        const label = <Text style={[styles.label, { color: activeInk(active, dense, colors, activeTextColor) }]}>{entry.title}</Text>;
        return (
          <Pressable
            key={entry.key}
            {...ariaSelected(active)}
            accessibilityRole="tab"
            accessibilityLabel={entry.title}
            accessibilityHint={itemHint}
            style={styles.hit}
            testID={`${testID}-chip-${entry.key}`}
            onPress={() => onSelect(entry.key)}
          >
            <View style={[styles.pill, ...paint]} testID={`${testID}-pill-${entry.key}`}>{label}</View>
          </Pressable>
        );
      })}
    </View>
  );
  return scroll ? <ScrollView horizontal showsHorizontalScrollIndicator={false}>{row}</ScrollView> : row;
};
