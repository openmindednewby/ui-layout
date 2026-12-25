/**
 * TruncatedText — a single-line text/link that middle-truncates to fit its container and
 * never overflows, at any width.
 *
 * THREE THINGS THAT LOOK LIKE THEY WOULD WORK AND DO NOT (all verified against
 * react-native-web 0.21, not assumed):
 *
 * 1. `numberOfLines={1}` alone. RN-web compiles it to `text-overflow: ellipsis`, which only
 *    truncates at the TAIL. Every URL from one publisher then collapses to the same
 *    `timesofindia.indiatimes.com/city/de…` prefix — the reader cannot tell the articles
 *    apart. There is no CSS for middle truncation, so it is computed in JS here.
 * 3. JS truncation alone. The character budget is estimated from the measured width, and an
 *    estimate can be wrong for an unusual glyph mix. So `numberOfLines={1}` is ALSO applied,
 *    as a hard backstop: if the estimate ever runs long, CSS clamps it. Overflow is then
 *    impossible by construction rather than by tuning.
 * 4. `onLayout` (on the `<Text>` OR on a wrapping `<View>`), and `ResizeObserver`. None of the
 *    three delivered a single callback for this element under RN-web 0.21. The measured width
 *    stayed 0, the character budget stayed 0, and the component silently degraded to exactly
 *    the tail-only CSS truncation of (1) — compiling, typechecking and passing its unit tests
 *    the whole time, because the helpers are pure and were never the broken part. Only a
 *    browser could catch it. Width now comes from `useAvailableWidth`, which reads the parent's
 *    inner width straight off the DOM on web; see that module for why the PARENT.
 *
 */
import React, { useCallback, useMemo, useRef } from "react";

import { Platform, StyleSheet, View, type Text as NativeText, type TextStyle } from "react-native";

import { UiText as Text } from '@dloizides/ui-feedback';

import { Tooltip } from "@dloizides/ui-primitives";

import { useFitBudget } from "./fitBudget";
import { pressTargetStyle } from "./pressTarget";
import { EllipsisAt } from "./EllipsisAt";
import { fitToBudget, formatUrlForDisplay } from "./truncate";
import { useAvailableWidth } from "./useAvailableWidth";

/**
 * Mean glyph width as a fraction of font size, for the system sans stack. Deliberately on the
 * WIDE side of the true average (~0.5) so the estimate errs toward truncating slightly early
 * rather than overflowing — and `numberOfLines` catches whatever it still gets wrong.
 */
const AVG_CHAR_WIDTH_RATIO = 0.58;
const DEFAULT_FONT_SIZE = 13;
/** Width is unknown until the first `onLayout`; render the full string for that one frame. */
const UNMEASURED = 0;

const styles = StyleSheet.create({
  base: { fontSize: DEFAULT_FONT_SIZE },
  /** `minWidth: 0` lets the text shrink inside a flex row instead of forcing the row wider. */
  fill: { flexShrink: 1, minWidth: 0 },
});

export interface TruncatedTextProps {
  /** The full value. Always the accessible name and the web tooltip, however it is displayed. */
  value: string;
  /**
   * Treat `value` as a URL: drop `scheme://`, a leading `www.` and a bare trailing slash so the
   * character budget is spent on the host and the slug rather than on boilerplate.
   */
  isUrl?: boolean;
  /** Web only: render a real `<a href>`, so middle-click and "copy link address" work. */
  href?: string;
  /** Where the cut shows: `Middle` (default) for ids and urls, `End` for titles. */
  ellipsisAt?: EllipsisAt;
  onPress?: () => void;
  style?: TextStyle | TextStyle[];
  testID: string;
  accessibilityLabel: string;
  accessibilityHint: string;
}

/** Characters that fit in `width` at `fontSize`, or 0 while the width is still unmeasured. */
function charBudget(width: number, fontSize: number): number {
  if (width <= UNMEASURED) return UNMEASURED;
  return Math.floor(width / (fontSize * AVG_CHAR_WIDTH_RATIO));
}

export const TruncatedText = ({
  value,
  isUrl = false,
  href,
  ellipsisAt = EllipsisAt.Middle,
  onPress,
  style,
  testID,
  accessibilityLabel,
  accessibilityHint,
}: TruncatedTextProps): React.ReactElement => {
  const { width, measureRef, onLayout } = useAvailableWidth();
  const hostRef = useRef<NativeText | null>(null);

  const attachRef = useCallback((node: NativeText | null) => {
    hostRef.current = node;
  }, []);

  const flatStyle = useMemo(
    () => StyleSheet.flatten([styles.base, style]) as TextStyle,
    [style],
  );
  const fontSize = flatStyle.fontSize ?? DEFAULT_FONT_SIZE;

  const estimate = charBudget(width, fontSize);
  const budget = useFitBudget({ hostRef, estimate, resetKey: `${width}|${value}` });
  const source = useMemo(() => (isUrl ? formatUrlForDisplay(value) : value), [value, isUrl]);
  const display = useMemo(() => fitToBudget(source, budget, ellipsisAt), [source, budget, ellipsisAt]);
  const isCut = display !== source;
  const webFocus: object = Platform.OS === "web" && isCut ? { focusable: true } : {};

  const isPressable = onPress !== undefined || href !== undefined;
  const hitBox = useMemo(
    () => (isPressable ? pressTargetStyle(fontSize, flatStyle.lineHeight) : null),
    [isPressable, fontSize, flatStyle.lineHeight],
  );

  return (
    <View ref={measureRef} onLayout={onLayout} style={styles.fill}>
      <Tooltip text={value} testID={`${testID}-tip`}>
        <Text
          ref={attachRef}
          numberOfLines={1}
          style={[styles.base, styles.fill, hitBox, style]}
          testID={testID}
          accessibilityRole={isPressable ? "link" : "text"}
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={accessibilityHint}
          {...webFocus}
          onPress={onPress}
          {...(Platform.OS === "web" && href !== undefined ? { href } : {})}
        >
          {display}
        </Text>
      </Tooltip>
    </View>
  );
};

export default TruncatedText;
