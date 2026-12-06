import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const CELL_WIDTH = 140;
const LONG_LABEL = 'Failed: the source timed out after three retries';

export interface StatusBadgeWrapShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a StatusBadge with `wrap` in a narrow table cell keeps its long label inside the cell. */
export const StatusBadgeWrapShowcase = ({ theme }: StatusBadgeWrapShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ flexDirection: 'row', width: CELL_WIDTH }}>
      <StatusBadge wrap label={LONG_LABEL} testID="status-badge-wrap" tone={BadgeTone.Danger} />
    </View>
  </UiProvider>
);
