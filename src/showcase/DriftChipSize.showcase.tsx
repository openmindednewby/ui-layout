import React from 'react';
import { View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { DriftChip } from '../DriftChip/DriftChip';

/** Showcase story: the drift chip at its default size at the opt-in small size (11 px text), and as a filled plate. */
export const DriftChipSizeShowcase = (): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={{ gap: 8 }}>
      <DriftChip accessibilityHint="showcase.driftChip.hint" accessibilityLabel="showcase.driftChip.md" badge="showcase.driftChip.badge" label="showcase.driftChip.md" testID="showcase-drift-chip-md" />
      <DriftChip accessibilityHint="showcase.driftChip.hint" accessibilityLabel="showcase.driftChip.sm" badge="showcase.driftChip.badge" label="showcase.driftChip.sm" size="sm" testID="showcase-drift-chip-sm" />
      <DriftChip accessibilityHint="showcase.driftChip.hint" accessibilityLabel="showcase.driftChip.plate" badge="showcase.driftChip.badge" label="showcase.driftChip.plate" plate={{ ground: colors.border }} testID="showcase-drift-chip-plate" />
    </View>
  );
};
