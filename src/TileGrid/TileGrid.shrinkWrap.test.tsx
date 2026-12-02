import { act, render, screen } from '@testing-library/react';
import { Text, View } from 'react-native';

import { TileGrid } from './TileGrid';

const CONTAINER = 336;
const GAP = 8;
const MIN_TILE = 100;
const TILE_COUNT = 5;
const PASSES = 6;

interface LayoutNode extends HTMLElement {
  __reactLayoutHandler: (event: { nativeEvent: { layout: { x: number; y: number; width: number; height: number } } }) => void;
}

function layout(node: HTMLElement, width: number): void {
  act(() => (node as LayoutNode).__reactLayoutHandler({ nativeEvent: { layout: { x: 0, y: 0, width, height: 0 } } }));
}

function shrinkWrappedWidth(tiles: HTMLElement[]): number {
  const widths = tiles.map((tile) => (tile.style.width.endsWith('px') ? Number.parseFloat(tile.style.width) : null));
  if (widths.some((width) => width === null)) return CONTAINER + GAP;
  return widths.reduce<number>((sum, width) => sum + (width ?? 0), 0) + GAP * (tiles.length - 1);
}

function renderInShrinkWrappingRow(): { grid: HTMLElement; tiles: HTMLElement[] } {
  render(
    <View style={{ flexDirection: 'row' }}>
      <TileGrid gap={GAP} maxColumns={3} minTileWidth={MIN_TILE} testID="tiles">
        {Array.from({ length: TILE_COUNT }, (_, index) => <Text key={index}>{index}</Text>)}
      </TileGrid>
    </View>,
  );
  return { grid: screen.getByTestId('tiles'), tiles: Array.from({ length: TILE_COUNT }, (_, index) => screen.getByTestId(`tiles-tile-${index}`)) };
}

describe('TileGrid in a shrink-wrapping row', () => {
  it('with layout fed back from its own tiles, stays at the container width', () => {
    const { grid, tiles } = renderInShrinkWrappingRow();
    let measured = CONTAINER;

    for (let pass = 0; pass < PASSES; pass += 1) { layout(grid, measured); measured = shrinkWrappedWidth(tiles); }

    expect(measured).toBeLessThanOrEqual(CONTAINER + GAP);
  });

  it('with a 0 px (unmeasured) container, keeps one full-width column instead of 0 px tiles', () => {
    const { grid, tiles } = renderInShrinkWrappingRow();

    layout(grid, 0);

    expect({ width: tiles[0].style.width, basis: tiles[0].style.flexBasis }).toEqual({ width: '', basis: '100%' });
  });
});
