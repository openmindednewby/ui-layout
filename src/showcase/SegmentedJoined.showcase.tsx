import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { SegmentedControl } from '../SegmentedControl/SegmentedControl';
import { SegmentedVariant } from '../SegmentedControl/SegmentedVariant';

const GAP = 8;
const OPTIONS = [{ label: 'showcase.segmented.recent', value: 'recent' }, { label: 'showcase.segmented.all', value: 'all' }];
const noop = (): void => undefined;

export interface SegmentedJoinedShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: SegmentedControl Raised (4 px gap) above Joined (no gap). */
export const SegmentedJoinedShowcase = ({ theme }: SegmentedJoinedShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }}>
      <SegmentedControl accessibilityLabel="showcase.segmented.raised" options={OPTIONS} testID="segmented-raised" value="recent" onChange={noop} />
      <SegmentedControl accessibilityLabel="showcase.segmented.joined" options={OPTIONS} testID="segmented-joined" value="recent" variant={SegmentedVariant.Joined} onChange={noop} />
    </View>
  </UiProvider>
);
