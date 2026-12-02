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
  testID: 'bulk-decision',
  visible: true,
  title: 'Close 3 cases?',
  message: 'The selected cases move to closed.',
  confirmTestID: 'bulk-decision-apply',
  cancelTestID: 'bulk-decision-keep',
  onConfirm: jest.fn(),
  onCancel: jest.fn(),
};

const isBefore = (first: Element, second: Element): boolean =>
  (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

describe('ConfirmDialog children slot', () => {
  it('with children, renders them after the message and before the buttons', () => {
    render(<ConfirmDialog {...baseProps}><input data-testid="reason-field" /></ConfirmDialog>);

    const field = screen.getByTestId('reason-field');

    expect(screen.getByTestId('bulk-decision-slot').contains(field)).toBe(true);
    expect(isBefore(screen.getByTestId('bulk-decision-message'), field)).toBe(true);
    expect(isBefore(field, screen.getByTestId('bulk-decision-keep'))).toBe(true);
    expect(isBefore(field, screen.getByTestId('bulk-decision-apply'))).toBe(true);
  });

  it('with no children, renders no slot', () => {
    render(<ConfirmDialog {...baseProps} />);

    const slot = screen.queryByTestId('bulk-decision-slot');

    expect(slot).toBeNull();
  });
});
