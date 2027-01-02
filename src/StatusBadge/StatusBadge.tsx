/**
 * StatusBadge — unified status pill. Colour comes from `tone` (theme scales); raw
 * `color`/`backgroundColor` still win, for existing callers.
 */
import React, { useMemo } from 'react';

import { StyleSheet, View } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';
import { cornerStyle, UiText as Text, useUi } from '@dloizides/ui-feedback';

import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';

import { BadgeSize } from './BadgeSize';
import { BadgeTone } from './BadgeTone';
import { readableRawInk } from './rawInk';
import { resolveToneColors } from './toneColors';
import { TONE_GLYPH } from './toneGlyph';

const DEFAULT_PADDING_H = CHIP_SIZE.paddingHorizontal;
const DEFAULT_PADDING_V = chipPaddingVertical(false);
const DASHED_PADDING_H = CHIP_SIZE.paddingHorizontal - CHIP_SIZE.borderWidth;
const DASHED_PADDING_V = chipPaddingVertical(true);
const DEFAULT_BORDER_RADIUS = CHIP_SIZE.radius;
const DEFAULT_FONT_SIZE = CHIP_SIZE.fontSize;
const ICON_GAP = 4;
const TAG_RADIUS = 6;
const SIZED_LINE_HEIGHT = CHIP_SIZE.lineHeight;

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: DEFAULT_PADDING_H,
    paddingVertical: DEFAULT_PADDING_V,
    borderRadius: DEFAULT_BORDER_RADIUS,
    alignSelf: 'flex-start',
    // Never wider than the container: a long label wraps inside the pill instead of being clipped.
    maxWidth: '100%',
    minWidth: 'auto',
  },
  badgeWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ICON_GAP,
  },
  badgeDashed: {
    borderWidth: CHIP_SIZE.borderWidth,
    borderStyle: 'dashed',
    paddingHorizontal: DASHED_PADDING_H,
    paddingVertical: DASHED_PADDING_V,
  },
  badgeTag: {
    borderRadius: TAG_RADIUS,
  },
  badgeWrap: {
    flexShrink: 1,
    minWidth: 0,
  },
  textWrap: {
    minWidth: 0,
  },
  textSized: {
    lineHeight: SIZED_LINE_HEIGHT,
  },
  text: {
    fontSize: DEFAULT_FONT_SIZE,
    lineHeight: SIZED_LINE_HEIGHT,
    fontWeight: '600',
    flexShrink: 1,
  },
});

const SIZE_BOX = {
  [BadgeSize.Regular]: null,
  [BadgeSize.Compact]: null,
  [BadgeSize.Tag]: styles.badgeTag,
  [BadgeSize.TagSlim]: styles.badgeTag,
};

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  color?: string;
  backgroundColor?: string;
  icon?: React.ReactNode;
  dashed?: boolean;
  /** Shows the tone's glyph before the label when no `icon` is given. */
  toneGlyph?: boolean;
  /** Every size draws the one 23 px chip (`CHIP_SIZE`); `Tag` / `TagSlim` keep a 6 px corner. `Compact` equals `Regular`. Default regular. */
  size?: BadgeSize;
  /** Lets the pill shrink to its cell so a long label wraps onto more lines. */
  wrap?: boolean;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const StatusBadge = ({
  label,
  tone = BadgeTone.Neutral,
  color: rawColor,
  backgroundColor: rawBackground,
  icon,
  dashed = false,
  toneGlyph = false,
  size = BadgeSize.Regular,
  wrap = false,
  testID = LAYOUT_TEST_IDS.statusLabel,
  accessibilityLabel,
  accessibilityHint,
}: StatusBadgeProps): React.ReactElement => {
  const { t, theme } = useUi();
  const toned = useMemo(() => resolveToneColors(theme, tone), [theme, tone]);
  const backgroundColor = rawBackground ?? toned.backgroundColor;
  const color = useMemo(
    () => (rawColor === undefined ? toned.color : readableRawInk(theme, rawColor, backgroundColor)),
    [rawColor, toned.color, theme, backgroundColor],
  );

  const dynamicBadge = useMemo(() => ({ backgroundColor }), [backgroundColor]);
  const dashedColor = useMemo(() => ({ borderColor: color }), [color]);
  const dynamicText = useMemo(() => ({ color }), [color]);
  const sizedText = size === BadgeSize.Regular ? null : styles.textSized;
  const glyph = toneGlyph ? <Text style={[styles.text, sizedText, dynamicText]} testID={`${testID}-glyph`}>{TONE_GLYPH[tone]}</Text> : null;
  const shown = icon ?? glyph;
  const hasIcon = shown !== undefined && shown !== null;

  return (
    <View
      accessibilityHint={accessibilityHint ?? t(LAYOUT_I18N.statusBadgeHint)}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[styles.badge, SIZE_BOX[size], cornerStyle(theme, 'badge'), wrap && styles.badgeWrap, hasIcon && styles.badgeWithIcon, dynamicBadge, dashed && styles.badgeDashed, dashed && dashedColor]}
      testID={testID}
    >
      {hasIcon ? <View aria-hidden>{shown}</View> : null}
      <Text style={[styles.text, sizedText, wrap && styles.textWrap, dynamicText]}>{label}</Text>
    </View>
  );
};

export default StatusBadge;
