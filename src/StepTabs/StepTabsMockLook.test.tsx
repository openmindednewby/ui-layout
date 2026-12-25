import { render, screen } from '@testing-library/react';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { StepTabsChip } from './StepTabsChip';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StepTabsLook } from './StepTabsLook';

const COLORS = { fill: 'rgb(238, 238, 238)', ring: 'rgb(204, 204, 204)' };
const TABS: StepTab[] = [
  { key: 'one', label: 'One', icon: null, colors: COLORS, accessibilityLabel: 'One', accessibilityHint: 'Opens one', testID: 'step-one' },
  { key: 'two', label: 'Two', icon: null, colors: COLORS, accessibilityLabel: 'Two', accessibilityHint: 'Opens two', testID: 'step-two' },
];
const BASE: StepTabsLook = { surface: StepTabsSurface.Card, marker: StepTabsMarker.Fill, colors: { background: 'rgb(255, 255, 255)', border: 'rgb(221, 221, 221)', shadow: 'rgb(0, 0, 0)' } };

const renderTabs = (look: StepTabsLook, compact: boolean): void => {
  render(<StepTabs accessibilityHint="hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="rgb(0, 0, 255)" compact={compact} labelColor="rgb(17, 17, 17)" look={look} tabs={TABS} testID="steps" onChange={jest.fn()} />);
};

const boxOf = (testID: string): CSSStyleDeclaration => window.getComputedStyle(screen.getByTestId(testID));

describe('StepTabs card inset', () => {
  it('with an inset in the look, pads the card by it', () => {
    renderTabs({ ...BASE, inset: { top: 10, horizontal: 8, bottom: 0 } }, false);

    const card = boxOf('steps-surround');

    expect({ top: card.paddingTop, left: card.paddingLeft, right: card.paddingRight, bottom: card.paddingBottom }).toEqual({ top: '10px', left: '8px', right: '8px', bottom: '0px' });
  });
});

describe('StepTabs tile chip', () => {
  it('when compact with the tile chip, draws a 44x32 rounded rectangle', () => {
    renderTabs({ ...BASE, chip: StepTabsChip.Tile }, true);

    const tile = boxOf('step-two-circle');

    expect({ width: tile.width, height: tile.height, radius: tile.borderTopLeftRadius }).toEqual({ width: '44px', height: '32px', radius: '10px' });
  });

  it('when compact with the tile chip, keeps a 44 px hit box and drops the label', () => {
    renderTabs({ ...BASE, chip: StepTabsChip.Tile }, true);

    const hit = boxOf('step-two');

    expect({ minHeight: hit.minHeight, minWidth: hit.minWidth, label: screen.queryByTestId('step-two-label') }).toEqual({ minHeight: '44px', minWidth: '44px', label: null });
  });
});

describe('StepTabsPill', () => {
  it('when compact with the pill chip, fills a 32 px pill inside a 44 px hit box', () => {
    renderTabs({ ...BASE, chip: StepTabsChip.Pill }, true);

    const fill = boxOf('step-one-fill');
    const hit = boxOf('step-one');

    expect({ fill: fill.height, radius: fill.borderTopLeftRadius, hit: hit.minHeight, hitPaint: hit.backgroundColor }).toEqual({ fill: '32px', radius: '10px', hit: '44px', hitPaint: 'rgba(0, 0, 0, 0)' });
  });
});
