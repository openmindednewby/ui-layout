import { fireEvent, render, screen } from '@testing-library/react';

import { FlowStep } from './FlowStep';

const COLORS = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(200, 0, 0)', text: 'rgb(3, 3, 3)', muted: 'rgb(4, 4, 4)' };

describe('FlowStep', () => {
  it('while waiting, draws the edge strip; a settled step has none', () => {
    render(<><FlowStep waiting colors={COLORS} status={<span />} testID="step" title="Face match" /><FlowStep colors={COLORS} status={<span />} testID="settled" title="Liveness" /></>);

    const edges = { waiting: screen.queryByTestId('step-edge') !== null, settled: screen.queryByTestId('settled-edge') !== null };

    expect(edges).toEqual({ waiting: true, settled: false });
  });

  it('when slim, drops the reason and the action slot', () => {
    render(<FlowStep slim actions={<span />} colors={COLORS} reason="A run failed" status={<span />} testID="step" title="Liveness" />);

    const shown = { reason: screen.queryByTestId('step-reason'), actions: screen.queryByTestId('step-actions') };

    expect(shown).toEqual({ reason: null, actions: null });
  });

  it('with an onPress, pressing the head calls it', () => {
    const onPress = jest.fn();
    render(<FlowStep colors={COLORS} status={<span />} testID="step" title="Address" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('step-head'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with a meta line, shows it in the head of a slim row', () => {
    render(<FlowStep slim colors={COLORS} meta="Latest run 18:20 · 1 run" status={<span />} testID="step" title="Liveness" />);

    const meta = screen.getByTestId('step-meta').textContent;

    expect(meta).toBe('Latest run 18:20 · 1 run');
  });

  it('when tinted and waiting, fills with the tint and draws the border in the edge colour', () => {
    render(<FlowStep tinted waiting colors={{ ...COLORS, tint: 'rgb(254, 226, 226)' }} status={<span />} testID="step" title="Screening" />);

    const style = screen.getByTestId('step').style;

    expect({ fill: style.backgroundColor, border: style.borderTopColor }).toEqual({ fill: 'rgb(254, 226, 226)', border: 'rgba(200,0,0,1.00)' });
  });
});
