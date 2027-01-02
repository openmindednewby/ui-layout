import { render, screen } from '@testing-library/react';

import { IdChip } from './IdChip';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name }: { name: string }) => <span data-icon={name} />,
}));

describe('IdChip size (CHIP_SIZE, 23 px / 12 px)', () => {
  it.each([true, false])('with compact %s, draws a 23 px box with 10 px sides inside a 44 px hit box', (compact) => {
    render(<IdChip accessibilityHint="hint" accessibilityLabel="copy" compact={compact} label="ID" testID="chip" value="abc" valueTestID="value" />);

    const hit = getComputedStyle(screen.getByTestId('chip'));
    const box = getComputedStyle(screen.getByTestId('chip-box'));
    const value = getComputedStyle(screen.getByTestId('value'));

    expect([hit.minHeight, hit.minWidth, box.minHeight, box.paddingLeft, box.paddingTop, value.fontSize, value.lineHeight]).toEqual(['44px', '44px', '23px', '10px', '2px', '12px', '17px']);
  });
});
