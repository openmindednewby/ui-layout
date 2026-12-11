import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { SegmentedControl } from '../SegmentedControl/SegmentedControl';

const GAP = 8;
const OPTIONS = [{ label: 'showcase.segmented.normal', value: 'normal' }, { label: 'showcase.segmented.fail', value: 'fail' }];
const noop = (): void => undefined;

export interface SegmentedDisabledShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: SegmentedControl enabled beside disabled. */
export const SegmentedDisabledShowcase = ({ theme }: SegmentedDisabledShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: GAP }}>
      <SegmentedControl accessibilityLabel="showcase.segmented.enabled" options={OPTIONS} testID="segmented-enabled" value="normal" onChange={noop} />
      <SegmentedControl disabled accessibilityLabel="showcase.segmented.disabled" options={OPTIONS} testID="segmented-disabled" value="normal" onChange={noop} />
    </View>
  </UiProvider>
);
