import { render, screen } from '@testing-library/react';

import { ReadOnlyBand } from './ReadOnlyBand';

const ACTIONS = [
  { key: 'approve', label: 'Approve', testID: 'locked-approve' },
  { key: 'reject', label: 'Reject', testID: 'locked-reject' },
];

function renderBand(): void {
  render(<ReadOnlyBand lockedActions={ACTIONS} lockedHint="You can only view" lockedLabel="Locked actions" reason="You can view this record" testID="band" title="Read only" />);
}

describe('ReadOnlyBand', () => {
  it('with locked actions, renders every action disabled', () => {
    renderBand();

    const disabled = ACTIONS.map((action) => screen.getByTestId(action.testID).getAttribute('aria-disabled'));

    expect(disabled).toEqual(['true', 'true']);
  });

  it('paints a filled band with ink that differs from the fill', () => {
    renderBand();

    const fill = getComputedStyle(screen.getByTestId('band')).backgroundColor;
    const ink = getComputedStyle(screen.getByText('Read only')).color;

    expect({ filled: fill !== 'rgba(0, 0, 0, 0)' && fill !== '', contrast: ink !== fill }).toEqual({ filled: true, contrast: true });
  });

  it('without locked actions, renders only the band', () => {
    render(<ReadOnlyBand lockedActions={[]} lockedHint="h" lockedLabel="l" reason="r" testID="band" title="Read only" />);

    const row = screen.queryByTestId('band-locked');

    expect(row).toBeNull();
  });
});
