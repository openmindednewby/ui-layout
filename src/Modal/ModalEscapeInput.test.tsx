import { fireEvent, render, screen } from '@testing-library/react';
import { TextInput, View } from 'react-native';

import { Modal } from './Modal';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

describe('Modal Escape with a focused field', () => {
  it('with a focused text input in an open modal, calls onClose once', () => {
    const onClose = jest.fn();
    render(
      <Modal visible title="Change status" onClose={onClose}>
        <TextInput testID="reason-input" />
      </Modal>,
    );
    const input = screen.getByTestId('reason-input');
    input.focus();

    fireEvent.keyDown(input, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('with focus inside an open menu in the modal, does not call onClose', () => {
    const onClose = jest.fn();
    render(
      <Modal visible title="Change status" onClose={onClose}>
        <View role="menu">
          <TextInput testID="menu-filter" />
        </View>
      </Modal>,
    );
    const input = screen.getByTestId('menu-filter');
    input.focus();

    fireEvent.keyDown(input, { key: 'Escape' });

    expect(onClose).not.toHaveBeenCalled();
  });
});
