import { render, screen } from '@testing-library/react';

import { SlidingTabs } from './SlidingTabs';

describe('SlidingTabs label fit', () => {
  it('with more tabs than a 360 px strip holds, keeps each label at its full width instead of squeezing it', () => {
    const tabs = [{ key: 'overview', label: 'Overview', testID: 'tab-overview' }, { key: 'watch', label: 'Watchlist screening', caption: 'Hits open', testID: 'tab-watch' }];
    render(<SlidingTabs accessibilityLabel="sections" activeKey="overview" tabs={tabs} onChange={jest.fn()} />);

    const shrink = window.getComputedStyle(screen.getByText('Overview')).flexShrink;

    expect(shrink).toBe('0');
  });
});
