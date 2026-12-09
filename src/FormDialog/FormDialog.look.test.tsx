import { render, screen } from '@testing-library/react';

import { FormDialog } from './FormDialog';
import type { ModalLook } from '../Modal/ModalLook';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

const renderDialog = (look?: ModalLook): ReturnType<typeof render> =>
  render(
    <FormDialog visible look={look} submitHint="Starts the run" submitLabel="Run" title="Run options" onCancel={jest.fn()} onSubmit={jest.fn()}>
      {null}
    </FormDialog>,
  );

describe('FormDialog look', () => {
  it('with no look, keeps the md preset width and the 16 px title', () => {
    renderDialog();

    const dialog = screen.getByTestId('form-dialog');

    expect(getComputedStyle(dialog).maxWidth).toBe('480px');
    expect(getComputedStyle(screen.getByText('Run options')).fontSize).toBe('16px');
  });

  it('with maxWidth 600, caps the dialog at 600 px', () => {
    renderDialog({ maxWidth: 600 });

    const dialog = screen.getByTestId('form-dialog');

    expect(getComputedStyle(dialog).maxWidth).toBe('600px');
  });

  it('with titleSize lg, draws an 18 px title', () => {
    renderDialog({ titleSize: 'lg' });

    const title = screen.getByText('Run options');

    expect(getComputedStyle(title).fontSize).toBe('18px');
  });
});
