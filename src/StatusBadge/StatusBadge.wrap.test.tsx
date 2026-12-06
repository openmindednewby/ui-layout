import { render, screen } from '@testing-library/react';

import { StatusBadge } from './StatusBadge';

const TEST_ID = 'badge';

describe('StatusBadge wrapping', () => {
  it('in a squeezed row, never shrinks below its longest word', () => {
    render(<StatusBadge backgroundColor="#eef0f4" color="#3c4452" label="Review" testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect(style.minWidth).toBe('auto');
  });

  it('with wrap, shrinks to its cell so a long label wraps', () => {
    render(<StatusBadge wrap label="Failed: the source timed out after three retries" testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect({ flexShrink: style.flexShrink, minWidth: style.minWidth }).toEqual({ flexShrink: '1', minWidth: '0px' });
  });
});

describe('StatusBadge wrap option', () => {
  it('with wrap, lets the pill shrink below its longest word', () => {
    render(<StatusBadge wrap backgroundColor="#eef0f4" color="#3c4452" label="Failed: upstream timeout" testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect({ minWidth: style.minWidth, flexShrink: style.flexShrink }).toEqual({ minWidth: '0px', flexShrink: '1' });
  });
});
