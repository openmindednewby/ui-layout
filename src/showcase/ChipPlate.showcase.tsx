import React from 'react';

import { View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { IdChip } from '../CopyableId/IdChip';
import { DriftChip } from '../DriftChip/DriftChip';

const GAP = 8;

/** Showcase story: an IdChip as today, then an IdChip and a DriftChip on the same plate. */
export const ChipPlateShowcase = (): React.ReactElement => {
  const plate = { ground: useUi().theme.colors.border };
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP }}>
      <IdChip compact filled accessibilityHint="showcase.chipPlate.copyHint" accessibilityLabel="showcase.chipPlate.copy" label="showcase.chipPlate.id" testID="showcase-id-chip-filled" value="ext-204" />
      <IdChip compact accessibilityHint="showcase.chipPlate.copyHint" accessibilityLabel="showcase.chipPlate.copy" filled={plate} label="showcase.chipPlate.id" testID="showcase-id-chip-plate" value="ext-204" />
      <DriftChip accessibilityHint="showcase.chipPlate.driftHint" accessibilityLabel="showcase.chipPlate.drift" badge="showcase.chipPlate.badge" label="showcase.chipPlate.drift" plate={plate} testID="showcase-drift-chip-on-plate" />
    </View>
  );
};
