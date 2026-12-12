import React from 'react';

import { Platform, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import type { ViewStyle } from 'react-native';

const PAD = 12;
const RADIUS = 8;
const BAND_Z_INDEX = 3;

const styles = StyleSheet.create({
  band: { alignItems: 'center', borderBottomWidth: 1, borderTopLeftRadius: RADIUS, borderTopRightRadius: RADIUS, flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: PAD, marginHorizontal: -PAD, marginTop: -PAD, paddingHorizontal: PAD, paddingVertical: 8 },
  card: { borderRadius: RADIUS, borderWidth: 1, minWidth: 0, padding: PAD },
  label: { fontSize: 14, fontWeight: '700', letterSpacing: 0.3, textTransform: 'uppercase' },
});

export interface StickySectionCardProps {
  label: string;
  ground: string;
  testID: string;
  stickyTop?: number;
  status?: React.ReactNode;
  nativeID?: string;
  children: React.ReactNode;
}

const pinnedAt = (top: number): ViewStyle => (Platform.OS === 'web' ? ({ position: 'sticky', top, zIndex: BAND_Z_INDEX } as unknown as ViewStyle) : {});

/** One page section in a ground-tinted card whose label band sticks under the page's sticky strip while the section scrolls. */
export const StickySectionCard = ({ label, ground, testID, stickyTop = 0, status, nativeID, children }: StickySectionCardProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View nativeID={nativeID} style={[styles.card, { backgroundColor: ground, borderColor: colors.border }]} testID={testID}>
      <View style={[styles.band, { backgroundColor: ground, borderBottomColor: colors.border }, pinnedAt(stickyTop)]} testID={`${testID}-band`}>
        <Text accessibilityRole="header" style={[styles.label, { color: colors.text }]} testID={`${testID}-label`}>{label}</Text>
        {status}
      </View>
      {children}
    </View>
  );
};
