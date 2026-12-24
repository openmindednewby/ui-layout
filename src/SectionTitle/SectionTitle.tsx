import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';

const TITLE_FONT = 15;
const ACTION_GAP = 4;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: ACTION_GAP, minHeight: MIN_TARGET_PX },
  title: { flexShrink: 1, fontSize: TITLE_FONT, fontWeight: '700' },
});

export interface SectionTitleProps {
  label: string;
  action?: React.ReactNode;
  testID?: string;
}

/** A section heading with an optional anchor action (such as a copy-link icon) right beside the text. */
export const SectionTitle = ({ label, action, testID }: SectionTitleProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View style={styles.row} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]} testID={testID === undefined ? undefined : `${testID}-text`}>{label}</Text>
      {action ?? null}
    </View>
  );
};
