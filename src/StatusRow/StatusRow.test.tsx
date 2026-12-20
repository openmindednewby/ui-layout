import { fireEvent, render, screen } from '@testing-library/react';

import { StatusRow } from './StatusRow';

const TEST_ID = 'row';
const PRESS = { onPress: jest.fn(), label: 'North Shop, 12.00', hint: 'Opens the entry' };

function insideButton(text: string): boolean {
  return screen.getByText(text).closest('button, [role="button"]') !== null;
}

describe('StatusRow', () => {
  it('with no press, is no button and can still be focused by script', () => {
    render(<StatusRow end="12.00" meta="3 March" testID={TEST_ID} title="North Shop" />);

    const row = screen.getByTestId(TEST_ID);
    row.focus();

    expect({ buttons: screen.queryAllByRole('button').length, tabIndex: row.getAttribute('tabindex'), focused: document.activeElement === row }).toEqual({ buttons: 0, tabIndex: '-1', focused: true });
  });

  it('with a press, its text is one button named by the label, pressed by a click', () => {
    const onPress = jest.fn();
    render(<StatusRow end="12.00" meta="3 March" press={{ ...PRESS, onPress }} testID={TEST_ID} title="North Shop" />);

    fireEvent.click(screen.getByRole('button', { name: PRESS.label }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with a press, keeps the actions and the error outside the button', () => {
    render(<StatusRow actions={<span>Undo</span>} badge={<span>Linked</span>} error={<span>Was changed</span>} press={PRESS} testID={TEST_ID} title="North Shop" />);

    const inside = ['North Shop', 'Linked', 'Undo', 'Was changed'].map(insideButton);

    expect(inside).toEqual([true, true, false, false]);
  });

  it('with a press, gives the text a target of at least 44 px', () => {
    render(<StatusRow press={PRESS} testID={TEST_ID} title="North Shop" />);

    const height = getComputedStyle(screen.getByTestId(`${TEST_ID}-press`)).minHeight;

    expect(height).toBe('44px');
  });

  it('with the end beside the title, keeps it at the right end of the title line', () => {
    render(<StatusRow end="12.00" testID={TEST_ID} title="North Shop" />);

    const end = screen.getByTestId(`${TEST_ID}-end`);

    expect({ left: getComputedStyle(end).marginLeft, line: end.parentElement?.textContent }).toEqual({ left: 'auto', line: 'North Shop12.00' });
  });

  it.each([
    [false, ['North Shop', 'Was changed', 'Undo']],
    [true, ['North Shop', 'Undo', 'Was changed']],
  ])('with actionsBelow %s, reads title, error and actions in the order %s', (actionsBelow, expected) => {
    render(<StatusRow actions={<span>Undo</span>} actionsBelow={actionsBelow} error={<span>Was changed</span>} testID={TEST_ID} title="North Shop" />);

    const order = Array.from(screen.getByTestId(TEST_ID).querySelectorAll('*')).filter((node) => node.children.length === 0).map((node) => node.textContent);

    expect(order).toEqual(expected);
  });

  it.each([[undefined, '1px'], [false, '0px']])('with divider %s, draws a top line of %s', (divider, width) => {
    render(<StatusRow divider={divider} testID={TEST_ID} title="North Shop" />);

    const line = getComputedStyle(screen.getByTestId(TEST_ID)).borderTopWidth;

    expect(line).toBe(width);
  });

  it('with no end, badge, error or actions, leaves no empty slot behind', () => {
    render(<StatusRow testID={TEST_ID} title="North Shop" />);

    const slots = ['end', 'actions'].map((slot) => screen.queryByTestId(`${TEST_ID}-${slot}`));

    expect(slots).toEqual([null, null]);
  });
});
