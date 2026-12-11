import { fireEvent, render, screen } from '@testing-library/react';

import { BadgeTone } from './BadgeTone';
import { StatusBadgeButton } from './StatusBadgeButton';

const TEST_ID = 'status-chip';

describe('StatusBadgeButton', () => {
  it('when pressed, calls onPress once', () => {
    const onPress = jest.fn();
    render(<StatusBadgeButton accessibilityHint="Opens change status" accessibilityLabel="Status: Approved" badge={{ label: 'Approved', tone: BadgeTone.Success }} testID={TEST_ID} onPress={onPress} />);

    fireEvent.click(screen.getByTestId(TEST_ID));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with an accessible label, is a named button', () => {
    render(<StatusBadgeButton accessibilityHint="Opens change status" accessibilityLabel="Status: Approved" badge={{ label: 'Approved' }} testID={TEST_ID} onPress={jest.fn()} />);

    const button = screen.getByRole('button', { name: 'Status: Approved' });

    expect(button.getAttribute('data-testid')).toBe(TEST_ID);
  });

  it('when disabled, does not call onPress', () => {
    const onPress = jest.fn();
    render(<StatusBadgeButton disabled accessibilityHint="Opens change status" accessibilityLabel="Status: Approved" badge={{ label: 'Approved' }} testID={TEST_ID} onPress={onPress} />);

    fireEvent.click(screen.getByTestId(TEST_ID));

    expect(onPress).not.toHaveBeenCalled();
  });

  it('with a badge, renders the badge inside under its own test id', () => {
    render(<StatusBadgeButton accessibilityHint="Opens change status" accessibilityLabel="Status: Approved" badge={{ label: 'Approved' }} testID={TEST_ID} onPress={jest.fn()} />);

    const badge = screen.getByTestId(`${TEST_ID}-badge`);

    expect(screen.getByTestId(TEST_ID).contains(badge)).toBe(true);
  });
});
