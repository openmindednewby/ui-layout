import React from 'react';

import { Platform, StyleSheet, View } from 'react-native';

import { CONTROL_ROW_PADDING_PX } from '@dloizides/design-tokens';
import { useUi } from '@dloizides/ui-feedback';

import type { TextStyle, ViewStyle } from 'react-native';

import { Text } from '../theme/Text';

const PAD = 12;
const RADIUS = 8;
const LIFTED_RADIUS = 10;
const BAND_Z_INDEX = 3;

const styles = StyleSheet.create({
  band: { alignItems: 'center', borderBottomWidth: 1, borderTopLeftRadius: RADIUS, borderTopRightRadius: RADIUS, flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: PAD, marginHorizontal: -PAD, marginTop: -PAD, paddingHorizontal: PAD, paddingVertical: CONTROL_ROW_PADDING_PX },
  barBand: { borderBottomWidth: 0 },
  barLabel: { fontSize: 15, fontWeight: '700', letterSpacing: 0, lineHeight: 18, textTransform: 'none' },
  card: { borderRadius: RADIUS, borderWidth: 1, minWidth: 0, padding: PAD },
  label: { fontSize: 14, fontWeight: '700', letterSpacing: 0.3, textTransform: 'uppercase' },
  liftedBand: { borderTopLeftRadius: LIFTED_RADIUS, borderTopRightRadius: LIFTED_RADIUS },
  liftedCard: { borderColor: 'transparent', borderRadius: LIFTED_RADIUS },
});

/** A lifted card edge: a solid edge colour under the card and a soft drop-shadow colour. */
export interface SectionLift {
  edge: string;
  shadow: string;
}

/** A filled label bar: its ground and its title colour. */
export interface SectionBar {
  ground: string;
  ink: string;
}

export interface StickySectionCardProps {
  label: string;
  ground: string;
  testID: string;
  stickyTop?: number;
  status?: React.ReactNode;
  nativeID?: string;
  lift?: SectionLift;
  bar?: SectionBar;
  children: React.ReactNode;
}

const pinnedAt = (top: number): ViewStyle => (Platform.OS === 'web' ? ({ position: 'sticky', top, zIndex: BAND_Z_INDEX } as unknown as ViewStyle) : {});

const liftOf = (lift: SectionLift | undefined): ViewStyle[] => (lift === undefined ? [] : [styles.liftedCard, { boxShadow: `0 6px 0 -2px ${lift.edge}, 0 10px 24px ${lift.shadow}` } as unknown as ViewStyle]);

const bandGroundOf = (ground: string, border: string, bar: SectionBar | undefined): ViewStyle => (bar === undefined ? { backgroundColor: ground, borderBottomColor: border } : { backgroundColor: bar.ground });

const labelLookOf = (text: string, bar: SectionBar | undefined): TextStyle[] => (bar === undefined ? [styles.label, { color: text }] : [styles.label, styles.barLabel, { color: bar.ink }]);

/** One page section in a ground-tinted card whose label band sticks under the page's sticky strip; `lift` raises the card, `bar` fills the band. */
export const StickySectionCard = ({ label, ground, testID, stickyTop = 0, status, nativeID, lift, bar, children }: StickySectionCardProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View nativeID={nativeID} style={[styles.card, { backgroundColor: ground, borderColor: colors.border }, ...liftOf(lift)]} testID={testID}>
      <View style={[styles.band, lift === undefined ? null : styles.liftedBand, bar === undefined ? null : styles.barBand, bandGroundOf(ground, colors.border, bar), pinnedAt(stickyTop)]} testID={`${testID}-band`}>
        <Text accessibilityRole="header" style={labelLookOf(colors.text, bar)} testID={`${testID}-label`}>{label}</Text>
        {status}
      </View>
      {children}
    </View>
  );
};
