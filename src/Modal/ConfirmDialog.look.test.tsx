import { render, screen } from '@testing-library/react';

import { ConfirmDialog } from './ConfirmDialog';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

jest.mock('@dloizides/ui-buttons', () => {
  const ReactModule = require('react') as typeof import('react');
  interface StubButtonProps { label: string; testID: string; onPress: () => void }
  const Button = ({ label, testID, onPress }: StubButtonProps) =>
    ReactModule.createElement('button', { 'data-testid': testID, onClick: onPress }, label);
  return { Button, IconButton: () => null };
});

const baseProps = {
  testID: 'order',
  visible: true,
  title: 'Place order?',
  onConfirm: jest.fn(),
  onCancel: jest.fn(),
};

const footerOrder = (): (string | null)[] =>
  Array.from(screen.getByTestId('order-footer').querySelectorAll('button')).map((b) => b.getAttribute('data-testid'));

describe('ConfirmDialog look', () => {
  it('with no look, keeps Cancel before Confirm', () => {
    render(<ConfirmDialog {...baseProps} message="m" />);

    const order = footerOrder();

    expect(order).toEqual(['order-cancel', 'order-confirm']);
  });

  it('with confirmFirst, puts Confirm before Cancel', () => {
    render(<ConfirmDialog {...baseProps} look={{ confirmFirst: true }} message="m" />);

    const order = footerOrder();

    expect(order).toEqual(['order-confirm', 'order-cancel']);
  });

  it('with a maxWidth, caps the dialog at it', () => {
    render(<ConfirmDialog {...baseProps} look={{ maxWidth: 400 }} message="m" />);

    const maxWidth = getComputedStyle(screen.getByTestId('order')).maxWidth;

    expect(maxWidth).toBe('400px');
  });

  it('with inlineButtons, keeps the buttons in a start-aligned row at any width', () => {
    render(<ConfirmDialog {...baseProps} look={{ inlineButtons: true, buttonGap: 8 }} message="m" />);

    const style = getComputedStyle(screen.getByTestId('order-footer'));

    expect({ dir: style.flexDirection, justify: style.justifyContent, gap: style.columnGap }).toEqual({ dir: 'row', justify: 'flex-start', gap: '8px' });
  });

  it('with no message, renders no message line', () => {
    render(<ConfirmDialog {...baseProps} />);

    const message = screen.queryByTestId('order-message');

    expect(message).toBeNull();
  });
});
