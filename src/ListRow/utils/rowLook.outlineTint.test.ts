import { RowSelectedStyle } from '../RowSelectedStyle';
import { resolveRowLook } from './rowLook';

import type { RowPalette } from './rowLook';

const PALETTE: RowPalette = { accent: 'accent', accentTint: 'tint', background: 'page', surface: 'surface', border: 'border', text: 'ink', hover: 'hover', pressed: 'pressed', focus: 'focus' };
const REST = { selected: false, hovered: false, pressed: false, focused: false };

describe('resolveRowLook', () => {
  it('with a selected outline-tint row, fills it with the accent tint inside the accent ring', () => {
    const state = { ...REST, selected: true };

    const look = resolveRowLook(RowSelectedStyle.OutlineTint, state, PALETTE);

    expect(look.container).toMatchObject({ backgroundColor: 'tint', boxShadow: 'inset 0px 0px 0px 2px accent' });
  });

  it('with a hovered outline-tint row that is not selected, fills it with the hover colour', () => {
    const state = { ...REST, hovered: true };

    const look = resolveRowLook(RowSelectedStyle.OutlineTint, state, PALETTE);

    expect(look.container).toEqual({ backgroundColor: 'hover' });
  });
});
