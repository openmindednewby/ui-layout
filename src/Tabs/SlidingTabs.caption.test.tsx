import { render, screen } from '@testing-library/react';

import { SlidingTabs } from './SlidingTabs';

describe('SlidingTabs caption', () => {
  it('with a caption, shows it under the tab label', () => {
    const tabs = [{ key: 'face', label: 'Face match', caption: 'Passed · Latest run 18:20 · 1 run', testID: 'tab-face' }, { key: 'aml', label: 'AML screening', testID: 'tab-aml' }];
    render(<SlidingTabs accessibilityLabel="checks" activeKey="face" tabs={tabs} onChange={jest.fn()} />);

    const captions = { face: screen.queryByTestId('tab-face-caption')?.textContent, aml: screen.queryByTestId('tab-aml-caption') };

    expect(captions).toEqual({ face: 'Passed · Latest run 18:20 · 1 run', aml: null });
  });
});
