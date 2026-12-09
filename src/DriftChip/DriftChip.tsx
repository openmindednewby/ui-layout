import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { driftBadgePaint } from './driftBadgePaint';

const RADIUS = 999;
const FONT_SIZE = 13;
const BADGE_FONT = 11;
const MIN_HEIGHT = 28;

const styles = StyleSheet.create({
  chip: { alignItems: 'center', alignSelf: 'flex-start', borderRadius: RADIUS, borderWidth: 1, flexDirection: 'row', gap: 6, maxWidth: '100%', minHeight: MIN_HEIGHT, paddingHorizontal: 10 },
  label: { flexShrink: 1, fontSize: FONT_SIZE },
  badge: { borderRadius: RADIUS, fontSize: BADGE_FONT, fontWeight: '700', paddingHorizontal: 6 },
});

export interface DriftChipProps {
  label: string;
  badge?: string | null;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
}

/** A read-only chip with an optional warning badge after the label, for "this value has since changed". */
export const DriftChip = ({ label, badge = null, accessibilityLabel, accessibilityHint, testID }: DriftChipProps): React.ReactElement => {
  const { theme } = useUi();
  const hasBadge = badge !== null && badge !== '';
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessible style={[styles.chip, { backgroundColor: theme.colors.surfaceElevated, borderColor: theme.colors.border }]} testID={testID}>
      <Text numberOfLines={1} style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      {hasBadge ? <Text style={[styles.badge, driftBadgePaint(theme)]} testID={`${testID}-badge`}>{badge}</Text> : null}
    </View>
  );
};
