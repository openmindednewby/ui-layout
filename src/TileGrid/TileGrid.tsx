import React, { useState } from 'react';

import { StyleSheet, View } from 'react-native';

const DEFAULT_GAP = 8;
const ONE_COLUMN = 1;

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  tile: { minWidth: 0 },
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

/** Equal-width tiles in as many columns as the container (not the window) fits, wrapping onto new rows; a phone gets two short tiles per row instead of one tall stack. */
export const TileGrid = ({ children, minTileWidth, maxColumns = Number.MAX_SAFE_INTEGER, gap = DEFAULT_GAP, testID }: TileGridProps): React.ReactElement => {
  const [width, setWidth] = useState<number | null>(null);
  const columns = tileColumnsAt(width, minTileWidth, gap, maxColumns);
  const tileWidth = width === null ? '100%' : tileWidthAt(width, columns, gap);
  return (
    <View style={[styles.grid, { gap }]} testID={testID} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {React.Children.toArray(children).map((child, index) => (
        <View key={React.isValidElement(child) && child.key !== null ? child.key : index} style={[styles.tile, { width: tileWidth }]} testID={testID === undefined ? undefined : `${testID}-tile-${index}`}>{child}</View>
      ))}
    </View>
  );
};
