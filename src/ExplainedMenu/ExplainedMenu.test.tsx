import { useState } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { ExplainedMenu } from './ExplainedMenu';

const ITEMS = [
  { key: 'copy', label: 'Copy', name: 'Copy it', text: 'Makes a second one.', isOff: false, testID: 'copy' },
  { key: 'move', label: 'Move', name: 'Move it', text: 'Not available: nowhere to go.', isOff: true, testID: 'move' },
  { key: 'send', label: 'Send', name: 'Send it', text: 'Sends it on.', isOff: false, testID: 'send' },
];

const Opened = ({ onPick }: { onPick: (key: string) => void }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((shown) => !shown)}>open</button>
      <button type="button">other</button>
      {open ? <ExplainedMenu items={ITEMS} label="Ways" testID="menu" onClose={() => setOpen(false)} onPick={(key) => { setOpen(false); onPick(key); }} /> : null}
    </>
  );
};

function openMenu(focused = true): { opener: HTMLElement; onPick: jest.Mock } {
  const onPick = jest.fn();
  render(<Opened onPick={onPick} />);
  const opener = screen.getByText('open');
  if (focused) opener.focus();
  fireEvent.click(opener);
  return { opener, onPick };
}

function pressWithMouse(target: HTMLElement): void {
  fireEvent.mouseDown(target);
  fireEvent.mouseUp(target);
  fireEvent.click(target);
  act(() => { jest.runOnlyPendingTimers(); });
}

function press(...keys: string[]): void {
  keys.forEach((key) => fireEvent.keyDown(document.activeElement ?? document.body, { key }));
}

afterEach(() => {
  jest.useRealTimers();
});

describe('ExplainedMenu', () => {
  it('on open, is named and puts focus on the first entry, described by its text', () => {
    openMenu();

    const first = document.activeElement;

    expect([screen.getByRole('menu').getAttribute('aria-label'), first?.getAttribute('aria-label')]).toEqual(['Ways', 'Copy it']);
    expect(document.getElementById(first?.getAttribute('aria-describedby') ?? '')?.textContent).toBe('Makes a second one.');
  });

  it.each([
    ['ArrowDown', ['ArrowDown'], 'move'],
    ['End', ['End'], 'send'],
    ['End then Home', ['End', 'Home'], 'copy'],
    ['ArrowUp on the first entry', ['ArrowUp'], 'copy'],
  ])('with %s, moves focus to that entry, also one that is off', (_name, keys, expected) => {
    openMenu();

    press(...keys);

    expect(document.activeElement?.getAttribute('data-testid')).toBe(expected);
  });

  it.each([['Enter'], [' ']])('with "%s" on an entry that is off, picks nothing and stays open', (key) => {
    const { onPick } = openMenu();

    press('ArrowDown', key);

    expect([onPick.mock.calls, screen.queryByRole('menu') === null]).toEqual([[], false]);
  });

  it.each([['Enter'], [' ']])('with "%s" on an entry that is on, picks it once and gives focus back', (key) => {
    const { onPick, opener } = openMenu();

    press('End', key);

    expect([onPick.mock.calls, document.activeElement === opener]).toEqual([[['send']], true]);
  });

  it('with entries pressed, hands over only the one that is on', () => {
    const { onPick } = openMenu();

    fireEvent.click(screen.getByTestId('move'));
    fireEvent.click(screen.getByTestId('send'));

    expect(onPick.mock.calls).toEqual([['send']]);
  });

  it.each([['Escape'], ['Tab']])('with %s, closes and gives focus back to what opened it', (key) => {
    const { opener } = openMenu();

    press(key);

    expect([screen.queryByRole('menu'), document.activeElement === opener]).toEqual([null, true]);
  });

  it.each([['has focus', true], ['never took focus, as in Safari', false]])('with an opener that %s pressed again, closes and stays closed', (_name, focused) => {
    jest.useFakeTimers();
    const { opener } = openMenu(focused);

    pressWithMouse(opener);

    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('with a press outside, closes', () => {
    jest.useFakeTimers();
    openMenu();

    pressWithMouse(screen.getByText('other'));

    expect(screen.queryByRole('menu')).toBeNull();
  });
});
