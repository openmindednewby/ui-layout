import { render, screen } from '@testing-library/react';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';

const COLORS = { fill: '#eeeeee', ring: '#cccccc' };
const TABS: StepTab[] = [{ key: 'one', label: 'One', icon: null, colors: COLORS, accessibilityLabel: 'One', accessibilityHint: 'Opens one', testID: 'step-one' }];
const LOOK = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: { background: '#ffffff', border: '#dddddd', shadow: '#000000' }, footer: <span data-testid="summary">1 waits</span>, trailing: <span data-testid="copy">copy</span> };

const renderTabs = (compact: boolean): void => {
  render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="#0000ff" compact={compact} labelColor="#111111" look={LOOK} tabs={TABS} testID="steps" onChange={jest.fn()} />);
};

describe('StepTabsSurround slots', () => {
  it('when not stuck, puts the footer and the trailing part in one row inside the card', () => {
    renderTabs(false);

    const footer = screen.queryByTestId('steps-footer');

    expect({ summary: footer?.contains(screen.getByTestId('summary')), copy: footer?.contains(screen.getByTestId('copy')), inCard: screen.getByTestId('steps-surround').contains(footer) }).toEqual({ summary: true, copy: true, inCard: true });
  });

  it('with a footer text longer than the row, lets the text shrink and keeps the trailing part whole', () => {
    renderTabs(false);

    const start = window.getComputedStyle(screen.getByTestId('summary').parentElement as HTMLElement);
    const trailing = screen.getByTestId('steps-footer').lastElementChild;

    expect({ shrink: start.flexShrink, min: start.minWidth, last: trailing === screen.getByTestId('copy') }).toEqual({ shrink: '1', min: '0px', last: true });
  });

  it('when stuck, drops the footer and keeps the trailing part at the end of the strip inside the card', () => {
    renderTabs(true);

    const trailing = screen.queryByTestId('steps-trailing');

    expect({ footer: screen.queryByTestId('summary'), inCard: screen.getByTestId('steps-surround').contains(trailing), copy: trailing?.contains(screen.getByTestId('copy')) }).toEqual({ footer: null, inCard: true, copy: true });
  });
});
