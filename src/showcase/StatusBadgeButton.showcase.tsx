import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { BadgeSize } from '../StatusBadge/BadgeSize';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadgeButton } from '../StatusBadge/StatusBadgeButton';

const ROW_GAP = 8;

export interface StatusBadgeButtonShowcaseProps {
  theme: UiTheme;
  onPress: () => void;
}

/** Showcase story: pressable status chips, regular and compact, plus a disabled one. */
export const StatusBadgeButtonShowcase = ({ theme, onPress }: StatusBadgeButtonShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: ROW_GAP }}>
      <StatusBadgeButton accessibilityHint="Opens change status" accessibilityLabel="Status: Approved" badge={{ label: 'Approved', tone: BadgeTone.Success }} testID="status-badge-button" onPress={onPress} />
      <StatusBadgeButton accessibilityHint="Opens change status" accessibilityLabel="Status: In review" badge={{ label: 'In review', tone: BadgeTone.Warning, size: BadgeSize.Compact, toneGlyph: true }} testID="status-badge-button-compact" onPress={onPress} />
      <StatusBadgeButton disabled accessibilityHint="Opens change status" accessibilityLabel="Status: Rejected" badge={{ label: 'Rejected', tone: BadgeTone.Danger }} testID="status-badge-button-disabled" onPress={onPress} />
    </View>
  </UiProvider>
);
