import { render, screen } from '@testing-library/react';

import { CountBadge } from './CountBadge';

describe('CountBadge size (CHIP_SIZE, 23 px / 12 px)', () => {
  it('with a count, draws the one fully round 23 px chip with 12 px text on a 17 px line', () => {
    render(<CountBadge count={3} testID="count" />);

    const box = getComputedStyle(screen.getByTestId('count'));
    const text = getComputedStyle(screen.getByText('3'));

    expect([box.height, box.minWidth, box.borderTopLeftRadius, text.fontSize, text.lineHeight]).toEqual(['23px', '23px', '999px', '12px', '17px']);
  });
});
