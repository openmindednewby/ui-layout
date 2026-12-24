import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const styles = StyleSheet.create({
  glyph: { fontSize: 13 },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
  row: { alignItems: 'center', flexDirection: 'row', gap: 8, paddingVertical: 4 },
});

export interface SectionLabelProps {
  label: string;
  glyph?: string;
  icon?: React.ReactNode;
  testID?: string;
}

const renderMark = (glyph: string | undefined, icon: React.ReactNode, color: { color: string }): React.ReactNode => {
  if (icon !== undefined && icon !== null) {
    return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{icon}</View>;
  }
  return glyph === undefined ? null : <Text accessibilityElementsHidden importantForAccessibility="no" style={[styles.glyph, color]}>{glyph}</Text>;
};

/** A small uppercase section heading, led by an optional decorative icon node or glyph (the icon wins). */
export const SectionLabel = ({ label, glyph, icon, testID }: SectionLabelProps): React.ReactElement => {
  const color = { color: useUi().theme.colors.textSecondary };
  return (
    <View style={styles.row} testID={testID}>
      {renderMark(glyph, icon, color)}
      <Text accessibilityRole="header" style={[styles.label, color]}>{label}</Text>
    </View>
  );
};
