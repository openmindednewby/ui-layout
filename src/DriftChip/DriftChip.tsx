import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { driftBadgePaint } from './driftBadgePaint';

const RADIUS = 999;
const FONT_SIZE = 13;
const BADGE_FONT = 11;
const MIN_HEIGHT = 28;
const SM_FONT_SIZE = 11;
const SM_BADGE_FONT = 10;
const SM_MIN_HEIGHT = 22;
const SM_PADDING = 8;
const SM_GAP = 4;
const SM_BADGE_PADDING = 5;
const PLATE_RADIUS = 6;
const PLATE_PADDING_X = 8;
const PLATE_PADDING_Y = 3;
const PLATE_FONT = 12;
const PLATE_LINE = 17;

/** Chip size: `md` (default) is 13 px text, `sm` is 11 px text with tighter padding. */
export type DriftChipSize = 'md' | 'sm';

const styles = StyleSheet.create({
  chip: { alignItems: 'center', alignSelf: 'flex-start', borderRadius: RADIUS, borderWidth: 1, flexDirection: 'row', gap: 6, maxWidth: '100%', minHeight: MIN_HEIGHT, paddingHorizontal: 10 },
  label: { flexShrink: 1, fontSize: FONT_SIZE },
  badge: { borderRadius: RADIUS, fontSize: BADGE_FONT, fontWeight: '700', paddingHorizontal: 6 },
  chipSm: { gap: SM_GAP, minHeight: SM_MIN_HEIGHT, paddingHorizontal: SM_PADDING },
  labelSm: { fontSize: SM_FONT_SIZE },
  chipPlate: { borderRadius: PLATE_RADIUS, borderWidth: 0, minHeight: 0, paddingHorizontal: PLATE_PADDING_X, paddingVertical: PLATE_PADDING_Y },
  labelPlate: { fontSize: PLATE_FONT, lineHeight: PLATE_LINE },
  badgeSm: { fontSize: SM_BADGE_FONT, paddingHorizontal: SM_BADGE_PADDING },
});

/** The filled plate look: a 6 px corner, no edge, 12 px text, on the caller's `ground` colour. */
export interface DriftChipPlate {
  ground: string;
}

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
export const DriftChip = ({ label, badge = null, accessibilityLabel, accessibilityHint, testID, size = 'md', plate }: DriftChipProps): React.ReactElement => {
  const { theme } = useUi();
  const hasBadge = badge !== null && badge !== '';
  const isSmall = size === 'sm';
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessible style={[styles.chip, isSmall ? styles.chipSm : null, { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }, plate === undefined ? null : [styles.chipPlate, { backgroundColor: plate.ground }]]} testID={testID}>
      <Text testID={`${testID}-label`} style={[styles.label, isSmall ? styles.labelSm : null, plate === undefined ? null : styles.labelPlate, { color: theme.colors.text }]}>{label}</Text>
      {hasBadge ? <Text style={[styles.badge, isSmall ? styles.badgeSm : null, driftBadgePaint(theme)]} testID={`${testID}-badge`}>{badge}</Text> : null}
    </View>
  );
};
