import { render, screen } from '@testing-library/react';

import { SegmentedControl } from './SegmentedControl';
import { SegmentedVariant } from './SegmentedVariant';

const OPTIONS = [{ label: 'One', value: 'one', testID: 'seg-one' }, { label: 'Two', value: 'two', testID: 'seg-two' }];
const sidesOf = (testID: string): string[] => {
  const { paddingLeft, paddingRight } = getComputedStyle(screen.getByTestId(testID));
  return [paddingLeft, paddingRight];
};

describe('SegmentedControl segmentPaddingX', () => {
  it.each([SegmentedVariant.Raised, SegmentedVariant.Joined, SegmentedVariant.Filled, SegmentedVariant.Boxed])('with 0 in the %s variant, draws every segment with no side padding', (variant) => {
    render(<SegmentedControl stretch accessibilityLabel="Mode" options={OPTIONS} segmentPaddingX={0} value="one" variant={variant} onChange={jest.fn()} />);

    const sides = [...sidesOf('seg-one'), ...sidesOf('seg-two')];

    expect(sides).toEqual(['0px', '0px', '0px', '0px']);
  });

  it('when omitted, keeps the 15 px side padding', () => {
    render(<SegmentedControl accessibilityLabel="Mode" options={OPTIONS} value="one" onChange={jest.fn()} />);

    const sides = sidesOf('seg-one');

    expect(sides).toEqual(['15px', '15px']);
  });
});
