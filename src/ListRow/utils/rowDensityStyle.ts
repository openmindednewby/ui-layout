import { RowDensity } from '../RowDensity';

import type { ViewStyle } from 'react-native';

const COMPACT_PAD_V = 6;
const FLUSH_RADIUS = 10;

/** Padding and corner of a row at this density: compact trims the height, flush leaves the inset and the rounding to the row's content. */
export function rowDensityStyle(density: RowDensity): ViewStyle {
  if (density === RowDensity.Compact) return { paddingVertical: COMPACT_PAD_V };
  if (density === RowDensity.Flush) return { borderRadius: FLUSH_RADIUS, paddingHorizontal: 0, paddingVertical: 0 };
  return {};
}
