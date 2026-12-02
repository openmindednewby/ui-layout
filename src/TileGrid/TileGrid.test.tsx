import { render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { TileGrid, tileBasisOf, tileColumnsAt, tileWidthAt } from './TileGrid';

const PHONE_CONTENT = 336;
const DESKTOP_CONTENT = 1200;
const MIN_TILE = 150;
const GAP = 8;

describe('tileColumnsAt', () => {
  it('with a 336 px phone column and 150 px tiles, fits two columns', () => {
    const columns = tileColumnsAt(PHONE_CONTENT, MIN_TILE, GAP, 5);

    expect(columns).toBe(2);
  });

  it('with a wide column, stops at maxColumns', () => {
    const columns = tileColumnsAt(DESKTOP_CONTENT, MIN_TILE, GAP, 5);

    expect(columns).toBe(5);
  });

  it('with the width not yet measured, uses one column', () => {
    const columns = tileColumnsAt(null, MIN_TILE, GAP, 5);

    expect(columns).toBe(1);
  });

  it('with a column narrower than one tile, still uses one column', () => {
    const columns = tileColumnsAt(100, MIN_TILE, GAP, 5);

    expect(columns).toBe(1);
  });
});

describe('tileWidthAt', () => {
  it('with two columns in 336 px and an 8 px gap, gives 164 px tiles', () => {
    const width = tileWidthAt(PHONE_CONTENT, 2, GAP);

    expect(width).toBe(164);
  });
});

describe('TileGrid', () => {
  it('renders every child in its own tile', () => {
    render(<TileGrid minTileWidth={MIN_TILE} testID="tiles"><Text>A</Text><Text>B</Text><Text>C</Text></TileGrid>);

    const third = screen.getByTestId('tiles-tile-2');

    expect(third.textContent).toBe('C');
  });
});

describe('tileBasisOf', () => {
  it('with four columns, gives each tile a quarter of the row', () => {
    const basis = tileBasisOf(4);

    expect(basis).toBe('25%');
  });
});
