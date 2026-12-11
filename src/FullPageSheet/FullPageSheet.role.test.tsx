import { render, screen } from '@testing-library/react';

import { FullPageSheet } from './FullPageSheet';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

describe('FullPageSheet dialog role on web', () => {
  it('when visible, exposes exactly one dialog', () => {
    render(
      <FullPageSheet visible accessibilityLabel="Invoice preview" onClose={jest.fn()}>
        <span>Body</span>
      </FullPageSheet>,
    );

    const dialogs = document.querySelectorAll('[role="dialog"]');

    expect(dialogs).toHaveLength(1);
  });

  it('when visible, names the one dialog with its label', () => {
    render(
      <FullPageSheet visible accessibilityLabel="Invoice preview" onClose={jest.fn()}>
        <span>Body</span>
      </FullPageSheet>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Invoice preview' });

    expect(dialog).toBeTruthy();
  });
});
