import { act, fireEvent, render, screen } from '@testing-library/react';

import { DropdownVariant } from './DropdownVariant';
import { ModalDropdown } from './ModalDropdown';

const OPTIONS = [
  { label: 'Alpha', value: 'a' as const },
  { label: 'Beta', value: 'b' as const },
];
const MODAL_REFOCUS_WAIT_MS = 200;

function renderWithSheetField(onChange: (value: 'a' | 'b') => void): void {
  render(
    <>
      <ModalDropdown
        accessibilityHint="Opens the menu"
        accessibilityLabel="Account"
        options={OPTIONS}
        testID="account-menu"
        value="a"
        variant={DropdownVariant.Modal}
        onChange={onChange}
      />
      <input data-testid="sheet-field" />
    </>,
  );
}

async function openAndPick(): Promise<void> {
  const trigger = screen.getByTestId('account-menu');
  trigger.focus();
  fireEvent.click(trigger);
  await act(async () => { await Promise.resolve(); });
  fireEvent.click(screen.getByTestId('account-menu-option-b'));
  await act(async () => { await new Promise((resolve) => { setTimeout(resolve, MODAL_REFOCUS_WAIT_MS); }); });
}

describe('ModalDropdown', () => {
  it('when onChange moves focus to another element, keeps focus there after the modal closes', async () => {
    renderWithSheetField(() => { screen.getByTestId('sheet-field').focus(); });

    await openAndPick();

    expect(document.activeElement).toBe(screen.getByTestId('sheet-field'));
  });

  it('when onChange leaves focus alone, returns focus to the trigger after the modal closes', async () => {
    renderWithSheetField(() => undefined);

    await openAndPick();

    expect(document.activeElement).toBe(screen.getByTestId('account-menu'));
  });
});
