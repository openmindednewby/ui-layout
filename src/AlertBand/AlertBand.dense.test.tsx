import { render, screen } from '@testing-library/react';

import { AlertBand } from './AlertBand';

function sizesOf(dense: boolean): Record<string, string> {
  render(<AlertBand dense={dense} reason="Two documents expired" testID="band" title="Review needed" wide />);
  const band = getComputedStyle(screen.getByTestId('band'));
  return {
    title: getComputedStyle(screen.getByText('Review needed')).fontSize,
    reason: getComputedStyle(screen.getByText('Two documents expired')).fontSize,
    padV: band.paddingTop,
    padH: band.paddingLeft,
  };
}

describe('AlertBand dense', () => {
  it('when dense, uses a 14 title, a 12 reason and 10/14 padding', () => {
    const sizes = sizesOf(true);

    expect(sizes).toEqual({ title: '14px', reason: '12px', padV: '10px', padH: '14px' });
  });

  it('when not dense, keeps the 15 title, 13 reason and 12/16 padding', () => {
    const sizes = sizesOf(false);

    expect(sizes).toEqual({ title: '15px', reason: '13px', padV: '12px', padH: '16px' });
  });
});
