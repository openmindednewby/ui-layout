import type { TextStyle } from "react-native";

import { MIN_TARGET_PX } from "../constants";

/** Rendered line box as a fraction of font size when the caller sets no `lineHeight`. */
const LINE_HEIGHT_RATIO = 1.3;
const HALF = 2;

/**
 * Grows a pressable line to a box of at least `MIN_TARGET_PX` on both axes. Equal padding keeps the
 * glyphs centred and the matching negative margin keeps the surrounding layout unchanged.
 */
export function pressTargetStyle(fontSize: number, lineHeight?: number): TextStyle {
  const line = lineHeight ?? Math.ceil(fontSize * LINE_HEIGHT_RATIO);
  const inset = Math.max(0, (MIN_TARGET_PX - line) / HALF);
  return {
    minHeight: MIN_TARGET_PX,
    minWidth: MIN_TARGET_PX,
    paddingVertical: inset,
    marginVertical: -inset,
  };
}
