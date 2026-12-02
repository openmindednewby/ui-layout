import React from 'react';
import { Text, View } from 'react-native';

import { TileGrid } from '../TileGrid';

const PHONE_COLUMN = 336;
const WIDE_COLUMN = 1000;
const MIN_TILE = 150;
const SECTION_GAP = 24;
const TILE_PADDING = 10;
const TILES = ['showcase.tileGrid.aml', 'showcase.tileGrid.document', 'showcase.tileGrid.face', 'showcase.tileGrid.liveness', 'showcase.tileGrid.address'];

const tile = (label: string): React.ReactElement => (
  <View key={label} style={{ borderWidth: 1, borderRadius: 8, padding: TILE_PADDING }} testID={`showcase-tile-${label}`}>
    <Text>{label}</Text>
  </View>
);

/** Showcase story: the same five status tiles in a 336 px phone column (two per row), in a shrink-wrapping row in that column (stays at column width) and a 1000 px column (five in one row, maxColumns 5). */
export const TileGridShowcase = (): React.ReactElement => (
  <View style={{ gap: SECTION_GAP }}>
    <View style={{ width: PHONE_COLUMN }}><TileGrid maxColumns={TILES.length} minTileWidth={MIN_TILE} testID="tile-grid-phone">{TILES.map(tile)}</TileGrid></View>
    <View style={{ width: PHONE_COLUMN }}><View style={{ flexDirection: 'row' }}><TileGrid maxColumns={3} minTileWidth={MIN_TILE} testID="tile-grid-shrink-wrap">{TILES.map(tile)}</TileGrid></View></View>
    <View style={{ width: WIDE_COLUMN }}><TileGrid maxColumns={TILES.length} minTileWidth={MIN_TILE} testID="tile-grid-wide">{TILES.map(tile)}</TileGrid></View>
  </View>
);
