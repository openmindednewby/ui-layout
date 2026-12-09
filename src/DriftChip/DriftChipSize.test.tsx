import { render, screen } from '@testing-library/react';

import { DriftChip } from './DriftChip';
import type { DriftChipSize } from './DriftChip';

const sizeOf = (size?: DriftChipSize): { label: string; badge: string; padding: string; minHeight: string } => {
  render(<DriftChip accessibilityHint="hint" accessibilityLabel="a11y" badge="v3" label="Standard KYC" size={size} testID="chip" />);
  const chip = getComputedStyle(screen.getByTestId('chip'));
  return {
    label: getComputedStyle(screen.getByTestId('chip-label')).fontSize,
    badge: getComputedStyle(screen.getByTestId('chip-badge')).fontSize,
    padding: chip.paddingLeft,
    minHeight: chip.minHeight,
  };
};

describe('DriftChip size', () => {
  it('with no size, keeps 13 px text, an 11 px badge, 10 px padding and a 28 px minimum height', () => {
    const look = sizeOf();

    expect(look).toEqual({ label: '13px', badge: '11px', padding: '10px', minHeight: '28px' });
  });

  it('with size sm, draws 11 px text, a 10 px badge, 8 px padding and a 22 px minimum height', () => {
    const look = sizeOf('sm');

    expect(look).toEqual({ label: '11px', badge: '10px', padding: '8px', minHeight: '22px' });
  });
});
