import React from 'react';
import { Text, View } from 'react-native';

import { StickyActionBar } from '../StickyActionBar/StickyActionBar';
import { StickyActionBarDock } from '../StickyActionBar/StickyActionBarDock';

const WIDE_COLUMN = 1000;
const SECTION_GAP = 24;

/** Showcase story: the same two actions in a 1000 px column, inline with the default dock and docked to the bottom edge with dock Always. */
export const StickyActionBarDockShowcase = (): React.ReactElement => (
  <View style={{ gap: SECTION_GAP, width: WIDE_COLUMN }}>
    <StickyActionBar accessibilityHint="showcase.stickyDock.hint" accessibilityLabel="showcase.stickyDock.responsive" testID="sticky-dock-responsive">
      <Text>showcase.stickyDock.clear</Text>
      <Text>showcase.stickyDock.apply</Text>
    </StickyActionBar>
    <StickyActionBar accessibilityHint="showcase.stickyDock.hint" accessibilityLabel="showcase.stickyDock.always" dock={StickyActionBarDock.Always} testID="sticky-dock-always">
      <Text>showcase.stickyDock.clear</Text>
      <Text>showcase.stickyDock.apply</Text>
    </StickyActionBar>
  </View>
);
