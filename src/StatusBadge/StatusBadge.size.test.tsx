import { render, screen } from '@testing-library/react';

import { BadgeSize } from './BadgeSize';
import { StatusBadge } from './StatusBadge';

const TEST_ID = 'badge';

describe('StatusBadge size', () => {
  it('with the compact size, draws a fully round 8x1 px chip', () => {
    render(<StatusBadge backgroundColor="#eef0f4" color="#3c4452" label="In use, locked" size={BadgeSize.Compact} testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect([style.paddingLeft, style.paddingTop, style.borderTopLeftRadius]).toEqual(['8px', '1px', '999px']);
  });

  it.each([
    [BadgeSize.Tag, '3px'],
    [BadgeSize.TagSlim, '2px'],
  ])('with the %s size, draws an 8 px inset tag with a 6 px corner and a 17 px line', (size, paddingTop) => {
    render(<StatusBadge backgroundColor="#eef0f4" color="#3c4452" label="15 of 15" size={size} testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));
    const text = getComputedStyle(screen.getByText('15 of 15'));

    expect([style.paddingLeft, style.paddingTop, style.borderTopLeftRadius, text.lineHeight]).toEqual(['8px', paddingTop, '6px', '17px']);
  });

  it('without a size, keeps the regular 10x4 px pill', () => {
    render(<StatusBadge backgroundColor="#eef0f4" color="#3c4452" label="Active" testID={TEST_ID} />);

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect([style.paddingLeft, style.paddingTop, style.borderTopLeftRadius]).toEqual(['10px', '4px', '12px']);
  });
});
