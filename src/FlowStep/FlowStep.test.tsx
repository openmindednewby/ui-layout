import { fireEvent, render, screen } from '@testing-library/react';

import { FlowStep } from './FlowStep';

const COLORS = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(200, 0, 0)', text: 'rgb(3, 3, 3)', muted: 'rgb(4, 4, 4)' };

describe('FlowStep', () => {
  it('while waiting, draws the edge colour on the leading border', () => {
    render(<FlowStep waiting colors={COLORS} status={<span />} testID="step" title="Face match" />);

    const style = getComputedStyle(screen.getByTestId('step'));

    expect(style.borderLeftColor).toBe('rgb(200, 0, 0)');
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
});
