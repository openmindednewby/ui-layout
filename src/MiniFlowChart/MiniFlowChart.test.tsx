import { render, screen } from '@testing-library/react';

import { describedByNode, expectVisuallyHidden } from '../__testing__/a11yVisibility';
import { MiniFlowChart } from './MiniFlowChart';

const OUTLINE = 'rgb(1, 2, 3)';
const OUTLINE_BORDER = 'rgba(1,2,3,1.00)';
const STEPS = [
  { key: 'a', label: 'First', color: 'rgb(10, 10, 10)', changed: false },
  { key: 'b', label: 'Second', color: 'rgb(20, 20, 20)', changed: true },
];
const RESULT = { key: 'r', label: 'Outcome', color: 'rgb(30, 30, 30)', changed: false };

function chartWith(result = RESULT): HTMLElement {
  render(<MiniFlowChart accessibilityLabel="Chart" outline={OUTLINE} result={result} steps={STEPS} testID="chart" textColor="rgb(4, 5, 6)" />);
  return screen.getByTestId('chart');
}

describe('MiniFlowChart', () => {
  it('with one changed step, outlines only that bar in the outline colour', () => {
    const chart = chartWith();

    const changed = Array.from(chart.querySelectorAll('[data-changed="true"]'));

    expect(changed.map((bar) => ({ text: bar.textContent, border: getComputedStyle(bar).borderTopColor }))).toEqual([{ text: 'Second', border: OUTLINE_BORDER }]);
  });

  it('with an unchanged result, borders the result box in its own colour', () => {
    chartWith();

    const box = screen.getByText('Outcome').parentElement as HTMLElement;

    expect(getComputedStyle(box).borderTopColor).toBe('rgba(30,30,30,1.00)');
  });

  it('with a changed result, borders the result box in the outline colour', () => {
    chartWith({ ...RESULT, changed: true });

    const box = screen.getByText('Outcome').parentElement as HTMLElement;

    expect(getComputedStyle(box).borderTopColor).toBe(OUTLINE_BORDER);
  });

  it('when large, uses the 13 px label size', () => {
    render(<MiniFlowChart large accessibilityLabel="Chart" result={RESULT} steps={STEPS} />);

    const size = getComputedStyle(screen.getByText('First')).fontSize;

    expect(size).toBe('13px');
  });

  it('with a hint, announces it through a visually hidden description', () => {
    render(<MiniFlowChart accessibilityHint="Pick the entry to see it" accessibilityLabel="Chart" result={RESULT} steps={STEPS} testID="hinted" />);

    const hint = describedByNode(screen.getByTestId('hinted'));

    expect(hint?.textContent).toBe('Pick the entry to see it');
    expectVisuallyHidden(hint as HTMLElement);
  });

  it('when framed, marks each bar with a left stripe in its own colour instead of a dot', () => {
    render(<MiniFlowChart framed accessibilityLabel="Chart" result={RESULT} steps={STEPS} testID="framed" />);

    const bar = screen.getByText('First').parentElement as HTMLElement;

    expect({ stripe: getComputedStyle(bar).borderLeftColor, children: bar.children.length }).toEqual({ stripe: 'rgba(10,10,10,1.00)', children: 1 });
  });
});
