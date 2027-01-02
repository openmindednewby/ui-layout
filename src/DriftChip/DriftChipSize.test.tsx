import { render, screen } from '@testing-library/react';

import { DriftChip } from './DriftChip';
import type { DriftChipSize } from './DriftChip';

const sizeOf = (size?: DriftChipSize): string[] => {
  render(<DriftChip accessibilityHint="hint" accessibilityLabel="a11y" badge="v3" label="Standard KYC" size={size} testID="chip" />);
  const chip = getComputedStyle(screen.getByTestId('chip'));
  const label = getComputedStyle(screen.getByTestId('chip-label'));
  return [label.fontSize, label.lineHeight, chip.paddingLeft, chip.paddingTop, chip.minHeight, getComputedStyle(screen.getByTestId('chip-badge')).fontSize];
};

describe('DriftChip size (CHIP_SIZE, 23 px / 12 px)', () => {
  it.each([[undefined], ['md' as const], ['sm' as const]])('with size %s, draws the one 23 px chip: 12 px text on a 17 px line, 10 px sides, an 11 px badge', (size) => {
    const look = sizeOf(size);

    expect(look).toEqual(['12px', '17px', '10px', '2px', '23px', '11px']);
  });
});
