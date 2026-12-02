import { render, screen } from '@testing-library/react';

import { StickyActionBar } from './StickyActionBar';
import { StickyActionBarDock } from './StickyActionBarDock';

const WIDE = 0;

describe('StickyActionBar dock', () => {
  it('with dock Always on a wide viewport, pins the bar to the bottom edge', () => {
    render(<StickyActionBar accessibilityLabel="Bulk actions" breakpoint={WIDE} dock={StickyActionBarDock.Always} testID="bar"><span>Close</span></StickyActionBar>);

    const bar = window.getComputedStyle(screen.getByTestId('bar'));

    expect(bar.position).toBe('sticky');
  });

  it('with dock Responsive on a wide viewport, keeps the inline row', () => {
    render(<StickyActionBar accessibilityLabel="Bulk actions" breakpoint={WIDE} dock={StickyActionBarDock.Responsive} testID="bar"><span>Close</span></StickyActionBar>);

    const bar = window.getComputedStyle(screen.getByTestId('bar'));

    expect(bar.position).not.toBe('sticky');
  });
});
