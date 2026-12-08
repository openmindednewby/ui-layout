import { render, screen } from '@testing-library/react';

import { FlowChart } from './FlowChart';

const COLORS = { line: 'rgb(9, 9, 9)', path: 'rgb(200, 0, 0)' };
const STEPS = [<span key="a">Screening</span>, <span key="b">Liveness</span>];

describe('FlowChart', () => {
  it('when narrow, draws the rail that joins the steps to the result', () => {
    render(<FlowChart colors={COLORS} result={<span>Result</span>} steps={STEPS} testID="chart" wide={false} />);

    const shown = { rail: screen.queryByTestId('chart-rail') !== null, result: screen.getByTestId('chart-result').textContent };

    expect(shown).toEqual({ rail: true, result: 'Result' });
  });

  it('when wide, puts the result beside the steps at its given width, without the rail', () => {
    render(<FlowChart wide colors={COLORS} result={<span>Result</span>} resultWidth={420} steps={STEPS} testID="chart" />);

    const box = { rail: screen.queryByTestId('chart-rail'), width: screen.getByTestId('chart-result').style.width };

    expect(box).toEqual({ rail: null, width: '420px' });
  });
});
