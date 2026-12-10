import { act, fireEvent, render, screen } from '@testing-library/react';

import { IdChip } from './IdChip';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name }: { name: string }) => <span data-icon={name} />,
}));

const renderFilled = (filled: boolean, writer: () => void = jest.fn()): void => {
  render(<IdChip compact accessibilityHint="hint" accessibilityLabel="copy" filled={filled} label="External ID" testID="chip" value="ext-1" writer={writer} />);
};

describe('IdChip filled', () => {
  it('with filled, paints the box in the grey fill with no outline', () => {
    renderFilled(true);

    const style = screen.getByTestId('chip-box').style;

    expect(style.borderTopColor).toBe('rgba(0,0,0,0.00)');
  });

  it('with filled before a copy, hides the copy glyph', () => {
    renderFilled(true);

    const glyph = screen.queryByTestId('chip-glyph');

    expect(glyph).toBeNull();
  });

  it('with filled after a copy, shows the copied glyph', async () => {
    renderFilled(true);

    await act(async () => { fireEvent.click(screen.getByTestId('chip')); });

    expect(screen.queryByTestId('chip-glyph')).not.toBeNull();
  });

  it('without filled, keeps the outline in the border colour', () => {
    renderFilled(false);

    const style = screen.getByTestId('chip-box').style;

    expect(style.borderTopColor).not.toBe('rgba(0,0,0,0.00)');
  });
});
