import React from 'react';
import { StyleSheet, View } from 'react-native';

import { StepTabsChip } from './StepTabsChip';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StuckTransition } from './stuckTransition';

const CARD_RADIUS = 12;
const SHADOW_RADIUS = 8;
const SHADOW_OFFSET = 2;

const styles = StyleSheet.create({
  plain: {},
  card: { borderRadius: CARD_RADIUS, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  band: { borderBottomWidth: 1, borderTopWidth: 1, paddingHorizontal: 16, paddingVertical: 8 },
  header: { paddingBottom: 6 },
  footer: { alignItems: 'center', flexDirection: 'row', gap: 8, justifyContent: 'space-between', paddingTop: 8 },
  footerStart: { flexShrink: 1, minWidth: 0 },
  stuckRow: { alignItems: 'center', flexDirection: 'row', gap: 4 },
  stuckStrip: { flex: 1, minWidth: 0 },
});

export interface StepTabsLookColors {
  background: string;
  border: string;
  shadow: string;
}

/** Opt-in text treatment: one weight for every label, caption size and colour. */
export interface StepTabsLookText {
  labelWeight?: '400' | '500' | '600' | '700';
  captionSize?: number;
  captionColor?: string;
}

export interface StepTabsLookInset {
  top: number;
  horizontal: number;
  bottom: number;
}

export interface StepTabsLook {
  surface: StepTabsSurface;
  marker: StepTabsMarker;
  colors: StepTabsLookColors;
  header?: React.ReactNode;
  chip?: StepTabsChip;
  footer?: React.ReactNode;
  trailing?: React.ReactNode;
  text?: StepTabsLookText;
  inset?: StepTabsLookInset;
}

interface SurroundProps {
  look: StepTabsLook | undefined;
  stuck: boolean;
  motion: StuckTransition;
  testID: string;
  children: React.ReactNode;
}

const insetOf = (inset: StepTabsLookInset | undefined): { paddingTop: number; paddingHorizontal: number; paddingBottom: number } | null => (inset === undefined ? null : { paddingTop: inset.top, paddingHorizontal: inset.horizontal, paddingBottom: inset.bottom });

const SURFACE_STYLE = { [StepTabsSurface.Plain]: styles.plain, [StepTabsSurface.Card]: styles.card, [StepTabsSurface.Band]: styles.band, [StepTabsSurface.CardHeader]: styles.card } as const;

/** Wraps the strip in the picked surround with its footer row; a stuck strip gains a soft shadow and keeps the trailing part at its end. */
export const StepTabsSurround = ({ look, stuck, motion, testID, children }: SurroundProps): React.ReactElement => {
  if (look === undefined || look.surface === StepTabsSurface.Plain) return <>{children}</>;
  const tint = { backgroundColor: look.colors.background, borderColor: look.colors.border };
  const lift = stuck ? { boxShadow: `0 ${SHADOW_OFFSET}px ${SHADOW_RADIUS}px ${look.colors.shadow}` } : null;
  const header = look.surface === StepTabsSurface.CardHeader && look.header !== undefined ? <View style={styles.header} testID={`${testID}-header`}>{look.header}</View> : null;
  const hasFooter = look.footer !== undefined || look.trailing !== undefined;
  const footer = hasFooter ? <View style={styles.footer} testID={`${testID}-footer`}><View style={styles.footerStart}>{look.footer}</View>{look.trailing}</View> : null;
  const body = stuck && look.trailing !== undefined
    ? <View style={styles.stuckRow}><View style={styles.stuckStrip}>{children}</View><View testID={`${testID}-trailing`}>{look.trailing}</View></View>
    : <>{children}{stuck ? null : footer}</>;
  return (
    <View style={[SURFACE_STYLE[look.surface], insetOf(look.inset), tint, lift, motion]} testID={`${testID}-surround`}>
      {stuck ? null : header}
      {body}
    </View>
  );
};

/** Whether compact steps draw as inline pills with their labels. */
export function isPillChip(look: StepTabsLook | undefined): boolean {
  return look?.chip === StepTabsChip.Pill;
}

/** Whether compact steps draw as 44x32 rounded-rectangle icon tiles. */
export function isTileChip(look: StepTabsLook | undefined): boolean {
  return look?.chip === StepTabsChip.Tile;
}
