import { render, screen } from '@testing-library/react';

import { SlidingTabs } from './SlidingTabs';

describe('SlidingTabs caption', () => {
  it('with a caption, shows it under the tab label', () => {
    const tabs = [{ key: 'face', label: 'Face match', caption: 'Passed · Latest run 18:20 · 1 run', testID: 'tab-face' }, { key: 'watch', label: 'Watchlist screening', testID: 'tab-watch' }];
    render(<SlidingTabs accessibilityLabel="checks" activeKey="face" tabs={tabs} onChange={jest.fn()} />);

    const captions = { face: screen.queryByTestId('tab-face-caption')?.textContent, watch: screen.queryByTestId('tab-watch-caption') };

    expect(captions).toEqual({ face: 'Passed · Latest run 18:20 · 1 run', watch: null });
  });
});
