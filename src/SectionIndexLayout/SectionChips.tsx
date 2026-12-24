import React from 'react';

import { Pressable, ScrollView, StyleSheet, View, type PressableProps } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';

import { ChipOverflow } from './ChipOverflow';

import type { SectionChipsLook } from './SectionChipsLook';
import type { SectionIndexEntry } from './types';

const DENSE_PILL_PX = 38;
const PILL_BORDER = 1;
const PILL_LINE = DENSE_PILL_PX - 2 * PILL_BORDER;
const DENSE_INSET = (MIN_TARGET_PX - DENSE_PILL_PX) / 2;
const DENSE_ROW_GAP = 1;
const SMALL_PILL_PX = 32;
const FILLED_PADDING = 9;

const styles = StyleSheet.create({
  root: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  scrollRow: { flexDirection: 'row', flexWrap: 'nowrap', gap: 8 },
  chip: { minHeight: MIN_TARGET_PX, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, borderWidth: 1 },
  label: { fontSize: 14, fontWeight: '600' },
  denseRow: { gap: 6 },
  denseChip: { paddingHorizontal: 12 },
  pillRow: { columnGap: 6, rowGap: DENSE_ROW_GAP, marginVertical: -DENSE_INSET },
  denseHit: { minHeight: MIN_TARGET_PX, justifyContent: 'center' },
  densePill: { minHeight: DENSE_PILL_PX, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 999, borderWidth: 1 },
  denseLabel: { fontSize: 13 },
  pillLabel: { lineHeight: PILL_LINE },
  smallPill: { minHeight: SMALL_PILL_PX },
  filled: { paddingHorizontal: FILLED_PADDING },
  smallLabel: { fontSize: 12 },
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
  /** Dense: 13 px labels, 12 px chip padding, 6 px gutter, active label on the surface colour. */
  dense?: boolean;
  /** With dense: a 38 px pill inside a 44 px hit box, rows 45 px apart. */
  pill?: boolean;
  small?: boolean;
  activeTextColor?: string;
  look?: SectionChipsLook;
  onSelect: (key: string) => void;
  testID: string;
}

export const SectionChips = ({ sections, activeKey, groupLabel, itemHint, overflow = ChipOverflow.Wrap, activeColor, dense = false, pill = false, small = false, activeTextColor, look, onSelect, testID }: SectionChipsProps): React.ReactElement => {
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
        const label = <Text style={[styles.label, dense && styles.denseLabel, dense && pill && !small && styles.pillLabel, small && styles.smallLabel, { color: activeInk(active, dense, colors, activeTextColor) }]}>{entry.title}</Text>;
        return (
          <Pressable
            key={entry.key}
            {...ariaSelected(active)}
            accessibilityRole="tab"
            accessibilityLabel={entry.title}
            accessibilityHint={itemHint}
            style={dense && pill ? styles.denseHit : [styles.chip, dense && styles.denseChip, ...paint]}
            testID={`${testID}-chip-${entry.key}`}
            onPress={() => onSelect(entry.key)}
          >
            {dense && pill ? <View style={[styles.densePill, small && styles.smallPill, ...paint]} testID={`${testID}-pill-${entry.key}`}>{label}</View> : label}
          </Pressable>
        );
      })}
    </View>
  );
  return scroll ? <ScrollView horizontal showsHorizontalScrollIndicator={false}>{row}</ScrollView> : row;
};
