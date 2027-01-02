import { render, screen } from '@testing-library/react';

import { BadgeSize } from './BadgeSize';
import { StatusBadge } from './StatusBadge';

const TEST_ID = 'badge';
const LABEL = 'In use, locked';

function boxOf(size?: BadgeSize, dashed = false): string[] {
  render(<StatusBadge backgroundColor="#eef0f4" color="#3c4452" dashed={dashed} label={LABEL} size={size} testID={TEST_ID} />);
  const style = getComputedStyle(screen.getByTestId(TEST_ID));
  const text = getComputedStyle(screen.getByText(LABEL));
  return [style.paddingLeft, style.paddingTop, style.borderTopLeftRadius, text.fontSize, text.lineHeight];
}

describe('StatusBadge size (CHIP_SIZE, 23 px / 12 px)', () => {
  it.each([[undefined], [BadgeSize.Regular], [BadgeSize.Compact]])('with size %s, draws the one fully round 23 px chip', (size) => {
    expect(boxOf(size)).toEqual(['10px', '3px', '999px', '12px', '17px']);
  });

  it.each([[BadgeSize.Tag], [BadgeSize.TagSlim]])('with the %s size, keeps the 6 px tag corner at the same 23 px height', (size) => {
    expect(boxOf(size)).toEqual(['10px', '3px', '6px', '12px', '17px']);
  });

  it('with a dashed border, gives the border width back so the chip stays 23 px', () => {
    expect(boxOf(undefined, true).slice(0, 2)).toEqual(['9px', '2px']);
  });
});
