import { render, screen } from '@testing-library/react';

import { SectionIndexLayout } from './SectionIndexLayout';

import type { SectionActiveColor } from './SectionActiveBox';

const SECTIONS = [
  { key: 'one', title: 'One', content: 'one body' },
  { key: 'two', title: 'Two', content: 'two body' },
];
const BOX = { chip: 'rgb(1, 2, 3)', fill: 'rgb(4, 5, 6)', ink: 'rgb(7, 8, 9)' };
const WIDE = 0;
const NARROW = 100000;

const show = (activeColor: SectionActiveColor, breakpoint: number): void => {
  render(<SectionIndexLayout activeColor={activeColor} breakpoint={breakpoint} indexHeading="On this page" itemHint="Shows the section" sections={SECTIONS} />);
};

describe('SectionIndexLayout with an active box', () => {
  it('on a wide viewport, draws the current entry on the fill in its ink without a side bar', () => {
    show(BOX, WIDE);

    const row = window.getComputedStyle(screen.getByTestId('section-index-index-one'));

    expect([row.backgroundColor, row.borderLeftWidth, window.getComputedStyle(screen.getAllByText('One')[0] as HTMLElement).color]).toEqual([BOX.fill, '0px', BOX.ink]);
  });

  it('on a wide viewport, leaves the other entries unfilled and in line with the current one', () => {
    show(BOX, WIDE);

    const rows = ['one', 'two'].map((key) => window.getComputedStyle(screen.getByTestId(`section-index-index-${key}`)));

    expect([rows[1]?.backgroundColor, rows[0]?.paddingLeft === rows[1]?.paddingLeft]).toEqual(['rgba(0, 0, 0, 0)', true]);
  });

  it('on a narrow viewport, fills the current chip with the chip colour', () => {
    show(BOX, NARROW);

    const chip = window.getComputedStyle(screen.getByTestId('section-index-chip-one'));

    expect(chip.backgroundColor).toBe(BOX.chip);
  });

  it('with a plain colour, keeps the side bar', () => {
    show(BOX.chip, WIDE);

    const row = window.getComputedStyle(screen.getByTestId('section-index-index-one'));

    expect(`${row.borderLeftWidth} ${row.borderLeftColor.replace(/\s/g, '')}`).toMatch(/^3px rgba?\(1,2,3[,)]/);
  });
});
