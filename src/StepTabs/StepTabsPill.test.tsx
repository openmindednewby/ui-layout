import { fireEvent, render, screen } from '@testing-library/react';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { StepTabsChip } from './StepTabsChip';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StepTabsLook } from './StepTabsLook';

const COLORS = { fill: '#eeeeee', ring: '#cccccc', badgeFill: '#333333', badgeRing: '#ffffff' };
const TABS: StepTab[] = [
  { key: 'one', label: 'One', icon: null, badge: <span />, colors: COLORS, accessibilityLabel: 'One: passed', accessibilityHint: 'Opens one', testID: 'step-one' },
  { key: 'two', label: 'Two', caption: 'Every change', icon: null, colors: COLORS, accessibilityLabel: 'Two', accessibilityHint: 'Opens two', testID: 'step-two' },
];

const lookOf = (chip: StepTabsChip | undefined): StepTabsLook => ({ surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: { background: '#ffffff', border: '#dddddd', shadow: '#000000' }, chip });
const renderTabs = (chip: StepTabsChip | undefined, compact: boolean, onChange: (key: string) => void = jest.fn()): void => {
  render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="#0000ff" compact={compact} labelColor="#111111" look={lookOf(chip)} tabs={TABS} testID="steps" onChange={onChange} />);
};

describe('StepTabs pill chip', () => {
  it('when compact with the pill chip, keeps every label and badge', () => {
    renderTabs(StepTabsChip.Pill, true);

    expect(screen.getByTestId('step-one-label').textContent).toBe('One');
    expect(screen.getByTestId('step-two-label').textContent).toBe('Two');
    expect(screen.getByTestId('step-one-badge')).toBeTruthy();
  });

  it('when compact with the pill chip, drops the caption and the bar', () => {
    renderTabs(StepTabsChip.Pill, true);

    expect(screen.queryByTestId('step-two-caption')).toBeNull();
    expect(screen.queryByTestId('step-one-bar')).toBeNull();
  });

  it('when compact with the icon chip, drops the labels', () => {
    renderTabs(StepTabsChip.Icon, true);

    expect(screen.queryByTestId('step-one-label')).toBeNull();
  });

  it('when not compact with the pill chip, keeps the round step with its caption', () => {
    renderTabs(StepTabsChip.Pill, false);

    expect(screen.getByTestId('step-two-caption').textContent).toBe('Every change');
  });

  it('with a pill pressed, reports its key', () => {
    const onChange = jest.fn();
    renderTabs(StepTabsChip.Pill, true, onChange);

    fireEvent.click(screen.getByTestId('step-two'));

    expect(onChange).toHaveBeenCalledWith('two');
  });
});
