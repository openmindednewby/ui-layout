import { act, fireEvent, render, screen } from '@testing-library/react';

import { IdChip } from './IdChip';
import type { IdChipProps } from './IdChip';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name }: { name: string }) => <span data-icon={name} />,
}));

const GROUND = 'rgb(1, 2, 3)';
const VALUE = 'ext-1';

const renderChip = (props: Partial<IdChipProps>): void => {
  render(<IdChip accessibilityHint="hint" accessibilityLabel="copy" label="External ID" testID="chip" value={VALUE} valueTestID="value" {...props} />);
};
const boxOf = (testID: string): string[] => {
  const { backgroundColor, borderTopLeftRadius, borderTopWidth, paddingLeft, paddingTop } = getComputedStyle(screen.getByTestId(testID));
  return [backgroundColor, borderTopLeftRadius, borderTopWidth, paddingLeft, paddingTop];
};
const textOf = (element: HTMLElement): string[] => {
  const { color, fontFamily, fontSize, lineHeight } = getComputedStyle(element);
  return [color, String(fontFamily.includes('monospace')), fontSize, lineHeight];
};

describe('IdChip plate', () => {
  it.each([[true, 'chip-box'], [false, 'chip-box']])('with a plate ground and compact %s, draws the plate box with no edge', (compact, boxID) => {
    renderChip({ compact, filled: { ground: GROUND } });

    const box = boxOf(boxID);

    expect(box).toEqual([GROUND, '6px', '0px', '10px', '3px']);
  });

  it('with a plate, draws the label like the value: same colour, body font, 12 px on a 17 px line', () => {
    renderChip({ compact: true, filled: { ground: GROUND } });

    const label = textOf(screen.getByText('External ID'));

    expect(label).toEqual(textOf(screen.getByTestId('value')));
    expect(label.slice(1)).toEqual(['false', '12px', '17px']);
  });

  it.each([true, false])('with a plate and compact %s, keeps the 44 px tap area', (compact) => {
    renderChip({ compact, filled: { ground: GROUND } });

    const { minHeight, minWidth } = getComputedStyle(screen.getByTestId('chip'));

    expect([minHeight, minWidth]).toEqual(['44px', '44px']);
  });

  it('with a plate and pressed, copies the full value and then shows the copied glyph', async () => {
    const writer = jest.fn();
    renderChip({ compact: true, display: 'e…1', filled: { ground: GROUND }, writer });
    const before = screen.queryByTestId('chip-glyph');

    await act(async () => { fireEvent.click(screen.getByTestId('chip')); });

    expect([before, writer.mock.calls, screen.queryByTestId('chip-glyph') === null]).toEqual([null, [[VALUE]], false]);
  });

  it('with filled true, keeps the 6 px corner and the monospace value', () => {
    renderChip({ compact: true, filled: true });

    const seen = [boxOf('chip-box')[1], textOf(screen.getByTestId('value'))[1]];

    expect(seen).toEqual(['6px', 'true']);
  });
});
