import React from 'react';
import { View } from 'react-native';

import { ListRow } from '../ListRow/ListRow';

/** Showcase story: list rows take the shared ui-motion hover and press wash (D-MC-1101). */
export const ListRowHoverWashShowcase = (): React.ReactElement => (
  <View>
    <ListRow accessibilityHint="showcase.listRowHoverWash.hint" accessibilityLabel="showcase.listRowHoverWash.rowA" selected={false} testID="showcase-list-row-wash-a" title="showcase.listRowHoverWash.rowA" onPress={() => undefined} />
    <ListRow accessibilityHint="showcase.listRowHoverWash.hint" accessibilityLabel="showcase.listRowHoverWash.rowB" selected testID="showcase-list-row-wash-b" title="showcase.listRowHoverWash.rowB" onPress={() => undefined} />
  </View>
);
