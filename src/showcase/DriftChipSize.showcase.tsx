import React from 'react';
import { View } from 'react-native';

import { DriftChip } from '../DriftChip/DriftChip';

/** Showcase story: the drift chip at its default size and at the opt-in small size (11 px text). */
export const DriftChipSizeShowcase = (): React.ReactElement => (
  <View style={{ gap: 8 }}>
    <DriftChip accessibilityHint="showcase.driftChip.hint" accessibilityLabel="showcase.driftChip.md" badge="showcase.driftChip.badge" label="showcase.driftChip.md" testID="showcase-drift-chip-md" />
    <DriftChip accessibilityHint="showcase.driftChip.hint" accessibilityLabel="showcase.driftChip.sm" badge="showcase.driftChip.badge" label="showcase.driftChip.sm" size="sm" testID="showcase-drift-chip-sm" />
  </View>
);
