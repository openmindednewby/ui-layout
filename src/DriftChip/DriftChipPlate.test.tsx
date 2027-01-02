import { render, screen } from '@testing-library/react';

import { DriftChip } from './DriftChip';
import type { DriftChipProps } from './DriftChip';

const BASE = { accessibilityHint: 'hint', accessibilityLabel: 'a11y', badge: 'v3', label: 'Standard KYC', testID: 'chip' };

function lookOf(props: Partial<DriftChipProps>): Record<string, string> {
  render(<DriftChip {...BASE} {...props} />);
  const { backgroundColor, borderTopLeftRadius, borderTopWidth, minHeight, paddingLeft, paddingTop } = getComputedStyle(screen.getByTestId('chip'));
  const { fontSize, lineHeight } = getComputedStyle(screen.getByTestId('chip-label'));
  return { backgroundColor, borderTopLeftRadius, borderTopWidth, minHeight, paddingLeft, paddingTop, fontSize, lineHeight };
}

describe('DriftChip plate', () => {
  it.each(['md', 'sm'] as const)('with a plate ground at size %s, draws a square-cornered plate in that colour with no edge', (size) => {
    const look = lookOf({ plate: { ground: 'rgb(1, 2, 3)' }, size });

    expect(look).toEqual({ backgroundColor: 'rgb(1, 2, 3)', borderTopLeftRadius: '6px', borderTopWidth: '0px', minHeight: '0px', paddingLeft: '10px', paddingTop: '3px', fontSize: '12px', lineHeight: '17px' });
  });

  it('without a plate, keeps the round chip with a 1 px edge', () => {
    const look = lookOf({});

    expect([look.borderTopLeftRadius, look.borderTopWidth, look.paddingLeft, look.fontSize]).toEqual(['999px', '1px', '10px', '12px']);
  });
});
