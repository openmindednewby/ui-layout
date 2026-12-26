import { render, screen } from '@testing-library/react';

import { ModalDropdown } from './ModalDropdown';

const OPTIONS = [
  { label: 'English', value: 'en' as const },
  { label: 'Greek', value: 'el' as const },
];

const renderDropdown = (triggerNativeID?: string): void => {
  render(
    <ModalDropdown
      accessibilityHint="Pick a language"
      accessibilityLabel="Language"
      options={OPTIONS}
      testID="locale-select"
      triggerNativeID={triggerNativeID}
      value="en"
      onChange={jest.fn()}
    />,
  );
};

describe('ModalDropdown triggerNativeID', () => {
  it('with a triggerNativeID, puts that id on the focusable trigger', () => {
    renderDropdown('profile-locale-trigger');

    const target = document.getElementById('profile-locale-trigger');

    expect(target).toBe(screen.getByTestId('locale-select'));
  });

  it('without a triggerNativeID, leaves the trigger without an id', () => {
    renderDropdown();

    const trigger = screen.getByTestId('locale-select');

    expect(trigger.getAttribute('id')).toBeNull();
  });
});
