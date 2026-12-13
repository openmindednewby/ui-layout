jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return {
    ...actual,
    useWindowDimensions: () => ({ width: 360, height: 640, scale: 1, fontScale: 1 }),
  };
});

jest.mock('@dloizides/rn-web-hooks', () => ({
  ...jest.requireActual('@dloizides/rn-web-hooks'),
  useReducedMotion: () => false,
}));

import { Text } from 'react-native';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import { DropdownVariant } from './DropdownVariant';
import { ModalDropdown } from './ModalDropdown';

const renderMoreMenu = (): void => {
  render(
    <ModalDropdown
      testID="more"
      accessibilityLabel="More"
      accessibilityHint="Opens more actions"
      value="none"
      options={[{ label: 'Notes', value: 'notes' }, { label: 'Export', value: 'export' }]}
      renderTrigger={() => <Text>more</Text>}
      variant={DropdownVariant.Menu}
      onChange={jest.fn()}
    />,
  );
};

describe('ModalDropdown menu at a 360 px viewport', () => {
  it('with Escape pressed on the focused trigger, removes the open menu', async () => {
    renderMoreMenu();
    const trigger = screen.getByTestId('more');
    fireEvent.click(trigger);
    trigger.focus();

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });

    await waitFor(() => expect(screen.queryByTestId('more-menu')).toBeNull());
  });

  it('with Escape pressed and the exit fade not yet run, takes the menu frame off screen at once', async () => {
    renderMoreMenu();
    const trigger = screen.getByTestId('more');
    fireEvent.click(trigger);
    const menu = await screen.findByTestId('more-menu');
    trigger.focus();

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });

    expect(menu.style.display).toBe('none');
  });
});
