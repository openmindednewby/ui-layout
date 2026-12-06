import { render, screen } from '@testing-library/react';

import { ChipOverflow } from '../SectionIndexLayout/ChipOverflow';
import { UnderlineTabs } from './UnderlineTabs';

const TABS = [
  { key: 'events', label: 'Events', testID: 'tab-events' },
  { key: 'webhooks', label: 'Webhooks', testID: 'tab-webhooks' },
];

describe('UnderlineTabs underline wrap', () => {
  it('with wrap overflow, lays the underline tabs in a wrapping tablist', () => {
    render(<UnderlineTabs accessibilityLabel="activity" activeKey="events" chipOverflow={ChipOverflow.Wrap} tabs={TABS} onChange={jest.fn()} />);

    const style = window.getComputedStyle(screen.getByRole('tablist', { name: 'activity' }));

    expect({ flexWrap: style.flexWrap, overflowX: style.overflowX }).toEqual({ flexWrap: 'wrap', overflowX: '' });
  });

  it('with the default overflow, keeps the underline tabs in a horizontal scroll', () => {
    render(<UnderlineTabs accessibilityLabel="activity" activeKey="events" tabs={TABS} onChange={jest.fn()} />);

    const overflowX = window.getComputedStyle(screen.getByRole('tablist')).overflowX;

    expect(overflowX).toBe('auto');
  });
});
