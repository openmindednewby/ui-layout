import React from 'react';
import { StyleSheet, View } from 'react-native';

import { StepTabsChip } from './StepTabsChip';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';

const CARD_RADIUS = 12;
const SHADOW_RADIUS = 8;
const SHADOW_OFFSET = 2;

const styles = StyleSheet.create({
  plain: {},
  card: { borderRadius: CARD_RADIUS, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  band: { borderBottomWidth: 1, borderTopWidth: 1, paddingHorizontal: 16, paddingVertical: 8 },
  header: { paddingBottom: 6 },
});

export interface StepTabsLookColors {
  background: string;
  border: string;
  shadow: string;
}

export interface StepTabsLook {
  surface: StepTabsSurface;
  marker: StepTabsMarker;
  colors: StepTabsLookColors;
  header?: React.ReactNode;
  chip?: StepTabsChip;
}

interface SurroundProps {
  look: StepTabsLook | undefined;
  stuck: boolean;
  testID: string;
  children: React.ReactNode;
}

const SURFACE_STYLE = { [StepTabsSurface.Plain]: styles.plain, [StepTabsSurface.Card]: styles.card, [StepTabsSurface.Band]: styles.band, [StepTabsSurface.CardHeader]: styles.card } as const;

/** Wraps the strip in the picked surround; a stuck strip gains a soft shadow. */
export const StepTabsSurround = ({ look, stuck, testID, children }: SurroundProps): React.ReactElement => {
  if (look === undefined || look.surface === StepTabsSurface.Plain) return <>{children}</>;
  const tint = { backgroundColor: look.colors.background, borderColor: look.colors.border };
  const lift = stuck ? { boxShadow: `0 ${SHADOW_OFFSET}px ${SHADOW_RADIUS}px ${look.colors.shadow}` } : null;
  const header = look.surface === StepTabsSurface.CardHeader && look.header !== undefined ? <View style={styles.header} testID={`${testID}-header`}>{look.header}</View> : null;
  return (
    <View style={[SURFACE_STYLE[look.surface], tint, lift]} testID={`${testID}-surround`}>
      {stuck ? null : header}
      {children}
    </View>
  );
};

/** Whether the selected step keeps its fill and only changes the ring. */
export function isRingMarker(look: StepTabsLook | undefined): boolean {
  return look?.marker === StepTabsMarker.Ring;
}

/** Whether compact steps draw as inline pills with their labels. */
export function isPillChip(look: StepTabsLook | undefined): boolean {
  return look?.chip === StepTabsChip.Pill;
}
