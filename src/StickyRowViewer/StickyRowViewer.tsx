import React from 'react';

import { Platform, StyleSheet, View } from 'react-native';

import type { ViewStyle } from 'react-native';

export interface StickyRowViewerProps {
  list: React.ReactNode;
  viewer: React.ReactNode;
  rowTop: number;
  width: number;
  testID?: string;
}

const STICKY_WEB = { position: 'sticky', top: 0 } as unknown as ViewStyle;

const styles = StyleSheet.create({
  list: { flex: 1, minWidth: 0 },
  row: { alignItems: 'flex-start', flexDirection: 'row', gap: 16 },
  viewer: { alignSelf: 'flex-start' },
});

/** A list with a viewer column that opens level with the picked row and sticks to the top while the list scrolls (web). */
export const StickyRowViewer = ({ list, viewer, rowTop, width, testID }: StickyRowViewerProps): React.ReactElement => (
  <View style={styles.row} testID={testID}>
    <View style={styles.list}>{list}</View>
    {viewer === null ? null : <View style={[styles.viewer, { marginTop: rowTop, width }, Platform.OS === 'web' ? STICKY_WEB : null]}>{viewer}</View>}
  </View>
);
