import { render, screen } from '@testing-library/react';

import { SectionChips } from './SectionChips';

const SECTIONS = [{ key: 'one', title: 'One', content: null }, { key: 'two', title: 'Two', content: null }];

const look = (dense: boolean, pill: boolean, small: boolean): string[] => {
  render(<SectionChips activeKey="one" dense={dense} groupLabel="Sections" itemHint="Shows the section" pill={pill} sections={SECTIONS} small={small} testID="s" onSelect={jest.fn()} />);
  const hit = getComputedStyle(screen.getByTestId('s-chip-two'));
  const box = getComputedStyle(screen.getByTestId('s-pill-two'));
  const label = getComputedStyle(screen.getByText('Two'));
  return [hit.minHeight, box.minHeight, box.paddingLeft, box.borderTopLeftRadius, label.fontSize, label.lineHeight];
};

describe('SectionChips size (CHIP_SIZE, 23 px / 12 px)', () => {
  it.each([[false, false, false], [true, false, false], [true, true, false], [true, true, true]])('with dense %s, pill %s, small %s, draws the one 23 px chip inside a 44 px hit box', (dense, pill, small) => {
    const seen = look(dense, pill, small);

    expect(seen).toEqual(['44px', '23px', '10px', '999px', '12px', '17px']);
  });
});
