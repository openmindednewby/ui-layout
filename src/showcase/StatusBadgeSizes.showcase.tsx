import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { BadgeSize } from '../StatusBadge/BadgeSize';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const GAP = 8;
const SIZES = [BadgeSize.Regular, BadgeSize.Compact, BadgeSize.Tag, BadgeSize.TagSlim];

export interface StatusBadgeSizesShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the same StatusBadge in every `BadgeSize`. */
export const StatusBadgeSizesShowcase = ({ theme }: StatusBadgeSizesShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }}>
      {SIZES.map((size) => <StatusBadge key={size} label={`showcase.statusBadge.${size}`} size={size} testID={`status-badge-size-${size}`} tone={BadgeTone.Success} />)}
    </View>
  </UiProvider>
);
