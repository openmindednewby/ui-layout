import React from 'react';

import { StyleSheet, View } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';
import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { plateBox, plateText, type ChipPlate } from '../chipPlate';
import { driftBadgePaint } from './driftBadgePaint';

const BADGE_FONT = 11;
const GAP = 6;
const BADGE_PADDING = 6;

/** Chip size: kept for callers; `md` and `sm` both draw the one 23 px chip (`CHIP_SIZE`, 12 px text). */
export type DriftChipSize = 'md' | 'sm';

const styles = StyleSheet.create({
  chip: { alignItems: 'center', alignSelf: 'flex-start', borderRadius: CHIP_SIZE.radius, borderWidth: CHIP_SIZE.borderWidth, flexDirection: 'row', gap: GAP, maxWidth: '100%', minHeight: CHIP_SIZE.height, paddingHorizontal: CHIP_SIZE.paddingHorizontal, paddingVertical: chipPaddingVertical(true) },
  label: { flexShrink: 1, fontSize: CHIP_SIZE.fontSize, lineHeight: CHIP_SIZE.lineHeight },
  badge: { borderRadius: CHIP_SIZE.radius, fontSize: BADGE_FONT, fontWeight: '700', paddingHorizontal: BADGE_PADDING },
  chipPlate: { minHeight: 0 },
});

export type DriftChipPlate = ChipPlate;

export interface DriftChipProps {
  label: string;
  badge?: string | null;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
  size?: DriftChipSize;
  /** Opt-in filled plate; omitted keeps the round chip with an edge. */
  plate?: DriftChipPlate;
}

/** A read-only chip with an optional warning badge after the label, for "this value has since changed". */
export const DriftChip = ({ label, badge = null, accessibilityLabel, accessibilityHint, testID, plate }: DriftChipProps): React.ReactElement => {
  const { theme } = useUi();
  const hasBadge = badge !== null && badge !== '';
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessible style={[styles.chip, { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }, plate === undefined ? null : [styles.chipPlate, plateBox(plate)]]} testID={testID}>
      <Text testID={`${testID}-label`} style={[styles.label, plate === undefined ? null : plateText, { color: theme.colors.text }]}>{label}</Text>
      {hasBadge ? <Text style={[styles.badge, driftBadgePaint(theme)]} testID={`${testID}-badge`}>{badge}</Text> : null}
    </View>
  );
};
