import { render, screen } from '@testing-library/react';

import { FactRow } from './FactRow';

describe('FactRow labelWidth', () => {
  it('with a labelWidth, puts the value left-aligned in one column after a fixed label', () => {
    render(<FactRow labelWidth={160} label="Screening ID" testID="fact" value="abc-123" />);

    const value = getComputedStyle(screen.getByTestId('fact-value'));
    const label = getComputedStyle(screen.getByTestId('fact-label'));

    expect({ align: value.textAlign, width: label.width }).toEqual({ align: 'left', width: '160px' });
  });

  it('without a labelWidth, keeps the value right-aligned', () => {
    render(<FactRow label="Screening ID" testID="fact" value="abc-123" />);

    const align = getComputedStyle(screen.getByTestId('fact-value')).textAlign;

    expect(align).toBe('right');
  });
});
