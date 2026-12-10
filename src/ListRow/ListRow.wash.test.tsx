import { fireEvent, render, screen } from '@testing-library/react';

import { MOTION_TEST_IDS } from '@dloizides/ui-motion';

import { ListRow } from './ListRow';

describe('ListRow', () => {
  it('with a pressable row, renders the shared wash layer and still fires onPress once', () => {
    const onPress = jest.fn();
    render(<ListRow accessibilityHint="Shows the invoice" accessibilityLabel="Invoice" selected={false} testID="row" title="2026-002" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('row'));

    expect(screen.getAllByTestId(MOTION_TEST_IDS.interactionWash)).toHaveLength(1);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
