import { render, screen } from '@testing-library/react';

import { curvePath, fitsWide, FlowChart, linkYsOf, tallestOf } from './FlowChart';

jest.mock('react-native-svg', () => ({ __esModule: true, default: ({ children }: { children?: unknown }) => <svg>{children as never}</svg>, Path: ({ d }: { d: string }) => <path d={d} /> }));

const COLORS = { line: 'rgb(9, 9, 9)', path: 'rgb(200, 0, 0)' };
const STEPS = [<span key="a">Screening</span>, <span key="b">Liveness</span>];

describe('FlowChart', () => {
  it('when narrow, draws the rail that joins the steps to the result', () => {
    render(<FlowChart colors={COLORS} result={<span>Result</span>} steps={STEPS} testID="chart" wide={false} />);

    const shown = { rail: screen.queryByTestId('chart-rail') !== null, result: screen.getByTestId('chart-result').textContent };

    expect(shown).toEqual({ rail: true, result: 'Result' });
  });

  it('when narrow without the rail, stacks the result full width under the steps with no rail', () => {
    render(<FlowChart colors={COLORS} rail={false} result={<span>Result</span>} steps={STEPS} testID="chart" wide={false} />);

    const shown = { rail: screen.queryByTestId('chart-rail'), last: screen.getByTestId('chart').lastElementChild?.textContent };

    expect(shown).toEqual({ rail: null, last: 'Result' });
  });

  it('when wide, puts the result beside the steps at its given width, without the rail', () => {
    render(<FlowChart wide colors={COLORS} result={<span>Result</span>} resultWidth={420} steps={STEPS} testID="chart" />);

    const box = { rail: screen.queryByTestId('chart-rail'), width: screen.getByTestId('chart-result').style.width };

    expect(box).toEqual({ rail: null, width: '420px' });
  });

  it('curvePath, from a step at height 10, bends into the result middle at 50', () => {
    const y = 10;

    const d = curvePath(y);

    expect(d).toBe('M0 10 C24 10 16 50 40 50');
  });

  it('linkYsOf, with two measured steps of different heights, starts each line at its step centre', () => {
    const boxes = [{ y: 0, height: 120 }, { y: 126, height: 74 }];

    const ys = linkYsOf(boxes, 2, 200);

    expect(ys).toEqual([30, 81.5]);
  });

  it('linkYsOf, before every step is measured, spaces the lines evenly', () => {
    const boxes = [{ y: 0, height: 120 }, undefined];

    const ys = linkYsOf(boxes, 2, 200);

    expect(ys).toEqual([25, 75]);
  });

  it('when wide, lets no step shrink below its content', () => {
    render(<FlowChart wide colors={COLORS} result={<span>Result</span>} steps={STEPS} testID="chart" />);

    const shrink = screen.getAllByTestId('chart-step').map((step) => window.getComputedStyle(step).flexShrink);

    expect(shrink).toEqual(['0', '0']);
  });

  it('fitsWide, at 768 px with a 420 px result, leaves the steps too little room and stacks', () => {
    const fits = fitsWide(768 - 300, 420);

    expect(fits).toBe(false);
  });

  it('fitsWide, at 1280 px with a 330 px result, keeps the steps beside the result', () => {
    const fits = fitsWide(1280 - 300, 330);

    expect(fits).toBe(true);
  });

  it('fitsWide, before the chart is measured, keeps the wide layout asked for', () => {
    const fits = fitsWide(0, 330);

    expect(fits).toBe(true);
  });
});

describe('tallestOf', () => {
  it('with every step measured, returns the tallest step height', () => {
    const boxes = [{ y: 0, height: 52 }, { y: 58, height: 70 }];

    const tallest = tallestOf(boxes, 2);

    expect(tallest).toBe(70);
  });

  it('with a step not measured yet, returns 0', () => {
    const boxes = [{ y: 0, height: 52 }, undefined];

    const tallest = tallestOf(boxes, 2);

    expect(tallest).toBe(0);
  });
});
