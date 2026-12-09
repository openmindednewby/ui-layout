import React from 'react';

import { StyleSheet, View } from 'react-native';

import { CardLookContext } from '../SectionCard/CardLook';
import type { CardLook } from '../SectionCard/CardLook';

const styles = StyleSheet.create({ stack: { gap: 12, minWidth: 0 } });

export interface FilesNotesHistoryProps {
  files: React.ReactNode;
  notes: React.ReactNode;
  history?: React.ReactNode;
  look?: CardLook;
  testID: string;
}

/** The closing block of a record tab: its files, then its notes thread, then its run history, as stacked cards. */
export const FilesNotesHistory = ({ files, notes, history, look, testID }: FilesNotesHistoryProps): React.ReactElement => (
  <CardLookContext.Provider value={look}>
    <View style={styles.stack} testID={testID}>
      <View testID={`${testID}-files`}>{files}</View>
      <View testID={`${testID}-notes`}>{notes}</View>
      {history === undefined ? null : <View testID={`${testID}-history`}>{history}</View>}
    </View>
  </CardLookContext.Provider>
);
