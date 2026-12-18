import { render, screen } from '@testing-library/react';

import { SegmentedControl } from './SegmentedControl';
import { SegmentedVariant } from './SegmentedVariant';

const OPTIONS = [
  { label: '30 days', value: 'recent', testID: 'seg-recent' },
  { label: 'All time', value: 'all', testID: 'seg-all' },
] as const;
const noop = (): void => undefined;

function trackGap(): string {
  const track = window.getComputedStyle(screen.getByTestId('seg'));
  return track.columnGap === '' ? track.gap : track.columnGap;
}

describe('SegmentedControl joined', () => {
  it('with variant Joined, puts no gap between the segments', () => {
    render(<SegmentedControl accessibilityLabel="Period" options={OPTIONS} testID="seg" value="recent" variant={SegmentedVariant.Joined} onChange={noop} />);

    const gap = trackGap();

    expect(gap).toBe('0px');
  });

  it('with variant Joined, lifts the selected segment like Raised', () => {
    render(<SegmentedControl accessibilityLabel="Period" options={OPTIONS} testID="seg" value="recent" variant={SegmentedVariant.Joined} onChange={noop} />);

    const selected = window.getComputedStyle(screen.getByTestId('seg-recent'));

    expect(selected.boxShadow).not.toBe('');
    expect(window.getComputedStyle(screen.getByTestId('seg-all')).boxShadow).toBe('');
  });

  it('with the default variant, keeps the 4 px gap', () => {
    render(<SegmentedControl accessibilityLabel="Period" options={OPTIONS} testID="seg" value="recent" onChange={noop} />);

    const gap = trackGap();

    expect(gap).toBe('4px');
  });
});
