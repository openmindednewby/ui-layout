import React from 'react';

import { StyleSheet } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

export interface RuledHeadingProps {
  text: string;
  testID?: string;
}

const styles = StyleSheet.create({
  head: { borderTopWidth: 1, fontSize: 13, fontWeight: '700', marginBottom: 2, marginTop: 8, paddingTop: 8 },
});

/** A small section heading set on a hairline rule, for sections stacked inside one card or pane. */
export const RuledHeading = ({ text, testID }: RuledHeadingProps): React.ReactElement => {
  const { theme } = useUi();
  return <Text accessibilityRole="header" style={[styles.head, { borderTopColor: theme.colors.border, color: theme.colors.text }]} testID={testID}>{text}</Text>;
};
