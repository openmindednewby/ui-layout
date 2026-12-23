import { fireEvent, render, screen } from '@testing-library/react';
import { TextInput } from 'react-native';

import { FormDialog } from './FormDialog';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

const renderDisabled = (onSubmit: () => void): ReturnType<typeof render> =>
  render(
    <FormDialog visible submitDisabled submitHint="Saves the name" submitLabel="Save name" title="Rename" onCancel={jest.fn()} onSubmit={onSubmit}>
      <TextInput testID="name-field" />
    </FormDialog>,
  );

describe('FormDialog submitDisabled', () => {
  it('with submitDisabled, the Save button is aria-disabled', () => {
    renderDisabled(jest.fn());

    const save = screen.getByTestId('form-save');

    expect(save.getAttribute('aria-disabled')).toBe('true');
  });

  it('with submitDisabled, submitting the form by Enter does not call onSubmit', () => {
    const onSubmit = jest.fn();
    renderDisabled(onSubmit);
    const form = screen.getByTestId('name-field').closest('form') as HTMLFormElement;

    fireEvent.submit(form);

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('with submitDisabled, pressing Save does not call onSubmit', () => {
    const onSubmit = jest.fn();
    renderDisabled(onSubmit);

    fireEvent.click(screen.getByTestId('form-save'));

    expect(onSubmit).not.toHaveBeenCalled();
  });
});
