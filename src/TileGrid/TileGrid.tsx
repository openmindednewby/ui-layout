import React, { useCallback, useState } from 'react';

import { StyleSheet, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import { nextGridMeasure, UNMEASURED } from './gridMeasure';

const DEFAULT_GAP = 8;
const ONE_COLUMN = 1;
const FULL_PERCENT = 100;
const HALF = 2;

const styles = StyleSheet.create({
  grid: { alignSelf: 'stretch', flexDirection: 'row', flexWrap: 'wrap' },
  tile: { flexGrow: 0, flexShrink: 0, minWidth: 0 },
});

export interface TileGridProps {
  children: React.ReactNode;
  /** The narrowest a tile may be; the grid fits as many columns as keep every tile at least this wide. */
  minTileWidth: number;
  maxColumns?: number;
  gap?: number;
  testID?: string;
}

/** How many equal columns fit a container of `width` while every tile stays at least `minTileWidth` wide; one column before the width is known. */
export function tileColumnsAt(width: number | null, minTileWidth: number, gap: number, maxColumns: number): number {
  if (width === null || minTileWidth <= 0) return ONE_COLUMN;
  const fit = Math.floor((width + gap) / (minTileWidth + gap));
  return Math.max(ONE_COLUMN, Math.min(maxColumns, fit));
}

/** The width of one tile when `columns` equal tiles share `width` with `gap` between them. */
export function tileWidthAt(width: number, columns: number, gap: number): number {
  return (width - gap * (columns - ONE_COLUMN)) / columns;
}

/** The share of the row one tile takes, as a percentage, so tile widths never feed back into the grid width. */
export function tileBasisOf(columns: number): `${number}%` {
  return `${FULL_PERCENT / columns}%`;
}

/** Equal-width tiles in as many columns as the container (not the window) fits, wrapping onto new rows; tiles are sized by percentage, the measured width only picks the column count. */
export const TileGrid = ({ children, minTileWidth, maxColumns = Number.MAX_SAFE_INTEGER, gap = DEFAULT_GAP, testID }: TileGridProps): React.ReactElement => {
  const [measure, setMeasure] = useState(UNMEASURED);
  const columnsAt = useCallback((width: number | null) => tileColumnsAt(width === null ? null : width - gap, minTileWidth, gap, maxColumns), [gap, minTileWidth, maxColumns]);
  const onLayout = useCallback((event: LayoutChangeEvent) => setMeasure((prev) => nextGridMeasure(prev, event.nativeEvent.layout.width, columnsAt)), [columnsAt]);
  const basis = tileBasisOf(columnsAt(measure.width));
  const half = gap / HALF;
  return (
    <View style={[styles.grid, { marginBottom: -gap, marginHorizontal: -half }]} testID={testID} onLayout={onLayout}>
      {React.Children.toArray(children).map((child, index) => (
        <View key={React.isValidElement(child) && child.key !== null ? child.key : index} style={[styles.tile, { flexBasis: basis, maxWidth: basis, paddingBottom: gap, paddingHorizontal: half }]} testID={testID === undefined ? undefined : `${testID}-tile-${index}`}>{child}</View>
      ))}
    </View>
  );
};
