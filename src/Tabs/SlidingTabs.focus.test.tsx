import { act, render, screen } from '@testing-library/react';

import { SlidingTabs } from './SlidingTabs';

const TABS = [
  { key: 'overview', label: 'Overview', testID: 'tab-overview' },
  { key: 'checks', label: 'Checks', testID: 'tab-checks' },
];

const focusWith = (visible: boolean): string => {
  jest.spyOn(Element.prototype, 'matches').mockReturnValue(visible);
  render(<SlidingTabs accessibilityLabel="tabs" activeKey="overview" tabs={TABS} onChange={jest.fn()} />);
  const tab = screen.getByTestId('tab-overview');
  act(() => { tab.focus(); });
  return window.getComputedStyle(tab).outlineStyle;
};

describe('SlidingTabItem focus ring', () => {
  afterEach(() => { jest.restoreAllMocks(); });

  it('with a pointer focus that is not focus-visible, shows no outline', () => {
    const outline = focusWith(false);

    expect(outline).not.toBe('solid');
  });

  it('with a keyboard focus that is focus-visible, shows the outline ring', () => {
    const outline = focusWith(true);

    expect(outline).toBe('solid');
  });
});
