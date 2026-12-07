import React from 'react';
import { Text, View } from 'react-native';

import { SideDock } from '../SideDock/SideDock';

const WIDE_COLUMN = 1200;
const TALL_MAIN = 1600;

const noop = (): void => undefined;

/** Showcase story: a tall main column with a run panel docked to its right that stays in view while the page scrolls. */
export const SideDockShowcase = (): React.ReactElement => (
  <View style={{ width: WIDE_COLUMN }}>
    <SideDock main={<View style={{ height: TALL_MAIN }}><Text>showcase.sideDock.main</Text></View>} testID="side-dock-story" title="showcase.sideDock.title" onClose={noop}>
      <Text>showcase.sideDock.body</Text>
    </SideDock>
  </View>
);
