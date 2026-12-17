import { render, screen } from '@testing-library/react';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StepTabsLook } from './StepTabsLook';

const COLORS = { fill: 'rgb(255, 255, 255)', ring: 'rgb(204, 204, 204)' };
const BASE: StepTabsLook = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Ring, colors: { background: 'rgb(255, 255, 255)', border: 'rgb(9, 9, 9)', shadow: 'rgb(9, 9, 9)' } };
const tabOf = (key: string): StepTab => ({ key, label: key, icon: null, caption: `${key} caption`, colors: COLORS, accessibilityLabel: key, accessibilityHint: key, testID: `step-${key}` });

const renderWith = (look: StepTabsLook): void => {
  render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="rgb(0, 0, 255)" compact={false} labelColor="rgb(17, 17, 17)" look={look} tabs={[tabOf('one'), tabOf('two')]} testID="steps" onChange={jest.fn()} />);
};

describe('StepTabs captions', () => {
  it('beside each other, keep a gap on both sides', () => {
    renderWith(BASE);

    const step = window.getComputedStyle(screen.getByTestId('step-two'));

    expect([step.paddingLeft, step.paddingRight]).toEqual(['6px', '6px']);
  });
});

describe('StepTabs text look', () => {
  it('with a text look, every label takes its weight and the caption its size and colour', () => {
    const look: StepTabsLook = { ...BASE, text: { labelWeight: '600', captionSize: 12, captionColor: 'rgb(71, 85, 105)' } };

    renderWith(look);

    const caption = screen.getByTestId('step-two-caption').style;
    expect({ active: screen.getByTestId('step-one-label').style.fontWeight, other: screen.getByTestId('step-two-label').style.fontWeight, size: caption.fontSize, color: caption.color, opacity: caption.opacity }).toEqual({ active: '600', other: '600', size: '12px', color: 'rgb(71, 85, 105)', opacity: '1' });
  });

  it('without a text look, adds no weight or caption size over the default styles', () => {
    const look = BASE;

    renderWith(look);

    expect({ active: screen.getByTestId('step-one-label').style.fontWeight, size: screen.getByTestId('step-two-caption').style.fontSize }).toEqual({ active: '', size: '' });
  });
});
