import { render, screen } from '@testing-library/react';

import { Modal } from './Modal';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

describe('Modal dialog role on web', () => {
  it('when visible, exposes exactly one dialog', () => {
    render(
      <Modal visible title="Change status" onClose={jest.fn()}>
        <span>Body</span>
      </Modal>,
    );

    const dialogs = document.querySelectorAll('[role="dialog"]');

    expect(dialogs).toHaveLength(1);
  });

  it('when visible, names the one dialog with its title', () => {
    render(
      <Modal visible title="Change status" onClose={jest.fn()}>
        <span>Body</span>
      </Modal>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Change status' });

    expect(dialog).toBeTruthy();
  });
});
