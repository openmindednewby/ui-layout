import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { BannerTone } from '../InlineBanner/BannerTone';
import { resolveBannerColors } from '../InlineBanner/bannerColors';
import { readableRawInk } from '../StatusBadge/rawInk';

import { lookBoxOf, lookTextOf, type AlertBandLook } from './AlertBandLook';

export type { AlertBandLook } from './AlertBandLook';

import type { UiTheme } from '@dloizides/ui-feedback';

const RADIUS = 8;

const styles = StyleSheet.create({
  action: { gap: 8 },
  actionWide: { alignItems: 'flex-end' },
  denseReason: { fontSize: 12 },
  denseRow: { paddingHorizontal: 14, paddingVertical: 10 },
  denseTitle: { fontSize: 14 },
  inlineTitle: { fontWeight: '700' },
  head: { alignItems: 'flex-start', flex: 1, flexDirection: 'row', gap: 10, minWidth: 0 },
  reason: { fontSize: 13 },
  row: { borderRadius: RADIUS, borderWidth: 1, gap: 12, paddingHorizontal: 16, paddingVertical: 12 },
  rowWide: { alignItems: 'center', flexDirection: 'row' },
  text: { flex: 1, gap: 2, minWidth: 0 },
  title: { fontSize: 15, fontWeight: '700' },
});

export interface AlertBandColors {
  background: string;
  border: string;
  text: string;
  muted: string;
}

export interface AlertBandProps {
  title: string;
  wide: boolean;
  tone?: BannerTone;
  colors?: AlertBandColors;
  icon?: React.ReactNode;
  reason?: string;
  action?: React.ReactNode;
  testID?: string;
  dense?: boolean;
  look?: AlertBandLook;
}

/** The band colours: the given ones, else the tone's banner wash with the theme's secondary text as the muted line. */
export function alertBandColorsOf(theme: UiTheme, tone: BannerTone, colors?: AlertBandColors): AlertBandColors {
  if (colors !== undefined) return colors;
  const banner = resolveBannerColors(theme, tone);
  return { background: banner.fill, border: banner.border, text: banner.ink, muted: readableRawInk(theme, theme.colors.textSecondary, banner.fill, banner.fill) };
}

/** A tinted alert band: icon, bold title and one-line reason on the left, the action that settles it on the right (under it when narrow). */
function InlineText({ title, reason, color, look, testID }: { title: string; reason?: string; color: string; look: AlertBandLook; testID?: string }): React.ReactElement {
  return (
    <Text accessibilityRole="header" style={[styles.text, styles.reason, lookTextOf(look), { color }]} testID={testID === undefined ? undefined : `${testID}-text`}>
      <Text style={styles.inlineTitle}>{title}</Text>
      {reason === undefined ? null : ` ${reason}`}
    </Text>
  );
}

/** A tinted alert band: icon, bold title and one-line reason on the left, the action that settles it on the right (under it when narrow). */
export const AlertBand = ({ title, wide, tone = BannerTone.Info, colors, icon, reason, action, testID, dense = false, look }: AlertBandProps): React.ReactElement => {
  const paint = alertBandColorsOf(useUi().theme, tone, colors);
  const textLook = lookTextOf(look);
  return (
    <View accessibilityRole="alert" style={[styles.row, dense ? styles.denseRow : null, wide ? styles.rowWide : null, { backgroundColor: paint.background, borderColor: paint.border }, lookBoxOf(look)]} testID={testID}>
      <View style={styles.head}>
        {icon}
        {look?.inlineTitle === true ? <InlineText color={paint.text} look={look} reason={reason} testID={testID} title={title} /> : (
          <View style={styles.text}>
            <Text accessibilityRole="header" style={[styles.title, dense ? styles.denseTitle : null, textLook, { color: paint.text }]}>{title}</Text>
            {reason === undefined ? null : <Text style={[styles.reason, dense ? styles.denseReason : null, textLook, { color: paint.muted }]}>{reason}</Text>}
          </View>
        )}
      </View>
      {action === undefined ? null : <View style={[styles.action, wide ? styles.actionWide : null]} testID={testID === undefined ? undefined : `${testID}-action`}>{action}</View>}
    </View>
  );
};
