import { render, screen } from '@testing-library/react';

import { BottomSheet } from './BottomSheet';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

describe('BottomSheet dialog role on web', () => {
  it('when visible, exposes exactly one dialog', () => {
    render(
      <BottomSheet visible title="Filters" onClose={jest.fn()}>
        <span>Body</span>
      </BottomSheet>,
    );

    const dialogs = document.querySelectorAll('[role="dialog"]');

    expect(dialogs).toHaveLength(1);
  });

  it('when visible, names the one dialog with its title', () => {
    render(
      <BottomSheet visible title="Filters" onClose={jest.fn()}>
        <span>Body</span>
      </BottomSheet>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Filters' });

    expect(dialog).toBeTruthy();
  });
});
