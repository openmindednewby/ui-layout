import { render, screen } from '@testing-library/react';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StepTabsLook } from './StepTabsLook';

const COLORS = { fill: 'rgb(254, 226, 226)', ring: 'rgb(254, 226, 226)', badgeFill: 'rgb(200, 0, 0)', badgeRing: 'rgb(255, 255, 255)' };
const LOOK: StepTabsLook = { surface: StepTabsSurface.Plain, marker: StepTabsMarker.Outline, colors: { background: 'rgb(255, 255, 255)', border: 'rgb(9, 9, 9)', shadow: 'rgb(9, 9, 9)' } };

const tabOf = (key: string, icon: StepTab['icon']): StepTab => ({ key, label: key, icon, colors: COLORS, accessibilityLabel: key, accessibilityHint: key, testID: `step-${key}` });

const renderOutline = (tabs: StepTab[]): void => {
  render(<StepTabs accessibilityHint="hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="rgb(0, 0, 255)" compact={false} labelColor="rgb(17, 17, 17)" look={LOOK} tabs={tabs} testID="steps" onChange={jest.fn()} />);
};

describe('StepTabs outline marker', () => {
  it('with an unselected step, draws a clear circle ringed in the neutral border', () => {
    renderOutline([tabOf('one', null), tabOf('two', null)]);

    const style = screen.getByTestId('step-two-circle').style;

    expect({ fill: style.backgroundColor, ring: style.borderTopColor }).toEqual({ fill: 'rgba(0, 0, 0, 0)', ring: 'rgba(9,9,9,1.00)' });
  });

  it('with the selected step, rings it in the active colour', () => {
    renderOutline([tabOf('one', null), tabOf('two', null)]);

    const ring = screen.getByTestId('step-one-circle').style.borderTopColor;

    expect(ring).toBe('rgba(0,0,255,1.00)');
  });

  it('with an icon function, draws the glyph in the neutral label ink', () => {
    const icon = jest.fn((color: string) => <span data-color={color} />);

    renderOutline([tabOf('one', icon)]);

    expect(icon).toHaveBeenCalledWith('rgb(17, 17, 17)');
  });
});
