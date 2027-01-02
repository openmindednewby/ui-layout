import React from 'react';

import { Platform, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';
import { UiText as Text, useUi, type UiThemeColors } from '@dloizides/ui-feedback';
import { SvgIcon } from '@dloizides/ui-icons';

import { plateBox, plateText, type ChipPlate } from '../chipPlate';
import { MIN_TARGET_PX } from '../constants';
import { CopyStatus } from './CopyStatus';
import { IdEllipsis } from './IdEllipsis';
import { useCopyToClipboard } from './useCopyToClipboard';

const RADIUS = 6;
const GAP = 6;
const COPY_ICON = 'copy';
const COPIED_ICON = 'check';
const ICON_SIZE = 14;
const COMPACT_INSET = (MIN_TARGET_PX - CHIP_SIZE.height) / 2;
const MONO = Platform.select({ web: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', default: 'monospace' });

const styles = StyleSheet.create({
  hit: { alignSelf: 'flex-start', justifyContent: 'center', maxWidth: '100%', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX },
  text: { flexShrink: 1 },
  fixed: { flexShrink: 0 },
  mono: { fontFamily: MONO, fontSize: CHIP_SIZE.fontSize, lineHeight: CHIP_SIZE.lineHeight },
  wrap: { minWidth: 0, wordBreak: 'break-all' } as object,
  icon: { flexShrink: 0 },
  compactHit: { marginVertical: -COMPACT_INSET },
  box: { alignItems: 'center', borderRadius: RADIUS, borderWidth: CHIP_SIZE.borderWidth, flexDirection: 'row', gap: GAP, minHeight: CHIP_SIZE.height, paddingHorizontal: CHIP_SIZE.paddingHorizontal, paddingVertical: chipPaddingVertical(true) },
});

const groundPaint = (filled: boolean | ChipPlate, colors: UiThemeColors): StyleProp<ViewStyle> => {
  if (typeof filled === 'object') return plateBox(filled);
  if (filled) return { backgroundColor: colors.border, borderColor: 'transparent' };
  return { backgroundColor: colors.surfaceElevated, borderColor: colors.border };
};

export interface IdChipProps {
  label: string;
  value: string | null;
  testID: string;
  accessibilityLabel: string;
  accessibilityHint: string;
  display?: string;
  valueTestID?: string;
  writer?: (text: string) => void | Promise<void>;
  width?: number;
  ellipsis?: IdEllipsis;
  /** Every chip draws the 23 px `CHIP_SIZE` box inside a 44 px hit box; compact lets that hit box take only 23 px of layout. */
  compact?: boolean;
  /** Filled: a grey ground with no outline; the glyph shows only once copied. A `{ ground }` draws the chip plate on that colour, with the label and value in the body font and the text colour. */
  filled?: boolean | ChipPlate;
}

/** An id chip: label and monospace value inside one box with a copy glyph; pressing it copies the full value; a set width keeps label and glyph whole and cuts the value at `ellipsis`, or wraps it anywhere with `IdEllipsis.Wrap` */
export const IdChip = ({ label, value, testID, accessibilityLabel, accessibilityHint, display, valueTestID, writer, width, ellipsis = IdEllipsis.Tail, compact = false, filled = false }: IdChipProps): React.ReactElement => {
  const { theme } = useUi();
  const copyable = value !== null && value !== '';
  const { status, copy } = useCopyToClipboard(value ?? '', writer);
  const ink = { color: theme.colors.text };
  const sized = width === undefined ? null : { width };
  const paint = groundPaint(filled, theme.colors);
  const isPlate = typeof filled === 'object';
  const type = isPlate ? plateText : styles.mono;
  const glyphShown = copyable && (filled === false || status === CopyStatus.Copied);
  const wraps = ellipsis === IdEllipsis.Wrap;
  const cut = wraps ? {} : { ellipsizeMode: ellipsis, numberOfLines: 1 };
  const body = (
    <>
      <Text style={[styles.fixed, type, isPlate ? ink : { color: theme.colors.textSecondary }]}>{label}</Text>
      <Text {...cut} style={[styles.text, type, wraps ? styles.wrap : null, ink]} testID={valueTestID}>{display ?? value}</Text>
      {glyphShown ? <View aria-hidden style={styles.icon} testID={`${testID}-glyph`}><SvgIcon color={ink.color} name={status === CopyStatus.Copied ? COPIED_ICON : COPY_ICON} size={ICON_SIZE} /></View> : null}
    </>
  );
  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled: !copyable }}
      disabled={!copyable}
      style={[styles.hit, compact ? styles.compactHit : null, sized]}
      testID={testID}
      onPress={copyable ? copy : undefined}
    >
      <View style={[styles.box, paint]} testID={`${testID}-box`}>{body}</View>
    </Pressable>
  );
};

export default IdChip;
