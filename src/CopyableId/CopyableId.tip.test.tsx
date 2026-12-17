import { fireEvent, render, screen } from '@testing-library/react';

import { CopyableId } from './CopyableId';

const GUID = '3f2a9c81-7b4e-4a10-9c3d-88f0a1b2d4e7';

describe('CopyableId tip', () => {
  it('with the pointer over the value, shows the shared tip with the full id', () => {
    render(<CopyableId testID="id" value={GUID} />);

    fireEvent.pointerEnter(screen.getByTestId('id-value-tip'));

    expect(screen.getByRole('tooltip').textContent).toContain(GUID);
  });

  it('on web, leaves no native title attribute, so only one tip shows', () => {
    const { container } = render(<CopyableId testID="id" value={GUID} />);

    const titled = container.querySelector('[title]');

    expect(titled).toBeNull();
  });
});
