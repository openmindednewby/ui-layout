import { render, screen } from '@testing-library/react';
import { TextInput, View } from 'react-native';

import { FormDialog } from './FormDialog';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

function openDialog(initialFocusTestID?: string): void {
  render(
    <FormDialog visible initialFocusTestID={initialFocusTestID} submitHint="Runs it" submitLabel="Run" title="Run" onCancel={jest.fn()} onSubmit={jest.fn()}>
      <View testID="options"><View role="radio" tabIndex={0} testID="option-a" /></View>
      <TextInput testID="reason" />
    </FormDialog>,
  );
}

describe('FormDialog initialFocusTestID', () => {
  it('without it, focuses the first field', () => {
    openDialog();

    const focused = document.activeElement;

    expect(focused).toBe(screen.getByTestId('reason'));
  });

  it('with the id of a focusable control, focuses that control', () => {
    openDialog('option-a');

    const focused = document.activeElement;

    expect(focused).toBe(screen.getByTestId('option-a'));
  });

  it('with the id of a group, focuses the first control inside it', () => {
    openDialog('options');

    const focused = document.activeElement;

    expect(focused).toBe(screen.getByTestId('option-a'));
  });

  it('with an id that is not in the dialog, focuses the first field', () => {
    openDialog('missing');

    const focused = document.activeElement;

    expect(focused).toBe(screen.getByTestId('reason'));
  });
});
