import { fireEvent, render, screen } from '@testing-library/react';

import { FlowCheckRow } from './FlowCheckRow';
import { FlowResultCard } from './FlowResultCard';

const COLORS = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(200, 0, 0)', text: 'rgb(3, 3, 3)', muted: 'rgb(4, 4, 4)', tint: 'rgb(254, 226, 226)' };

describe('FlowCheckRow', () => {
  it('while waiting, fills with the tint and borders in the edge colour', () => {
    render(<FlowCheckRow waiting colors={COLORS} status={<span />} testID="row" title="Screening" />);

    const style = screen.getByTestId('row').style;

    expect({ fill: style.backgroundColor, border: style.borderTopColor }).toEqual({ fill: 'rgb(254, 226, 226)', border: 'rgba(200,0,0,1.00)' });
  });

  it('when settled, keeps the edge colour on the left border only', () => {
    render(<FlowCheckRow colors={COLORS} status={<span />} testID="row" title="Liveness" />);

    const style = screen.getByTestId('row').style;

    expect({ left: style.borderLeftColor, top: style.borderTopColor, fill: style.backgroundColor }).toEqual({ left: 'rgba(200,0,0,1.00)', top: 'rgba(2,2,2,1.00)', fill: 'rgb(1, 1, 1)' });
  });

  it('with an onPress and side, pressing the reason or the meta below the head calls it each time', () => {
    const onPress = jest.fn();
    render(<FlowCheckRow side colors={COLORS} meta="2 hits" reason="Waits for you" status={<span />} testID="row" title="Watchlist" onPress={onPress} />);

    [screen.getByTestId('row-reason'), screen.getByTestId('row-meta')].forEach((part) => fireEvent.click(part));

    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('with an onPress, pressing the head calls it', () => {
    const onPress = jest.fn();
    render(<FlowCheckRow colors={COLORS} status={<span />} testID="row" title="Address" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('row-head'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with an onPress, gives the head button a 44 px target from the control height plus half the control gap', () => {
    render(<FlowCheckRow colors={COLORS} status={<span />} testID="row" title="Address" onPress={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('row-head'));

    expect({ min: style.minHeight, pad: style.paddingTop, lines: style.alignContent }).toEqual({ min: '32px', pad: '6px', lines: 'center' });
  });

  it('as a status row, hugs its control with the shared 4 px row padding and sets no min-height of its own', () => {
    render(<FlowCheckRow colors={COLORS} status={<span />} testID="row" title="Address" />);

    const style = getComputedStyle(screen.getByTestId('row'));

    expect({ min: style.minHeight, pad: style.paddingTop }).toEqual({ min: '0px', pad: '4px' });
  });

  it('with actions and an onPress, keeps the actions out of the head button in their own full-width row', () => {
    render(<FlowCheckRow actions={<button type="button">Run</button>} colors={COLORS} status={<span>Passed</span>} testID="row" title="Liveness" onPress={jest.fn()} />);

    const layout = { inHead: screen.getByTestId('row-head').querySelector('button') !== null, basis: getComputedStyle(screen.getByTestId('row-actions')).flexBasis };

    expect(layout).toEqual({ inHead: false, basis: '100%' });
  });

  it('with stacked actions, spaces them by the 12 px control gap so their 44 px hit areas never overlap', () => {
    render(<FlowCheckRow actions={<button type="button">Run</button>} colors={COLORS} status={<span>Passed</span>} testID="row" title="Liveness" />);

    const style = getComputedStyle(screen.getByTestId('row-actions'));

    expect(style.gap).toBe('12px');
  });

  it('when inline, puts the actions at the right of the same line instead of a full-width row', () => {
    render(<FlowCheckRow inline actions={<button type="button">Run</button>} colors={COLORS} status={<span>Passed</span>} testID="row" title="Liveness" onPress={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('row-actions'));

    expect({ basis: style.flexBasis, left: style.marginLeft }).toEqual({ basis: 'auto', left: 'auto' });
  });

  it('when inline, caps the actions at the row width so wide actions wrap inside the row', () => {
    render(<FlowCheckRow inline actions={<button type="button">Run</button>} colors={COLORS} status={<span>Passed</span>} testID="row" title="Liveness" onPress={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('row-actions'));

    expect(style.maxWidth).toBe('100%');
  });

  it('with a reason, meta and actions, shows each in its slot', () => {
    render(<FlowCheckRow actions={<span>Run</span>} colors={COLORS} meta="No run yet" reason="Matches wait" status={<span />} testID="row" title="Face match" />);

    const shown = ['row-reason', 'row-meta', 'row-actions'].map((id) => screen.getByTestId(id).textContent);

    expect(shown).toEqual(['Matches wait', 'No run yet', 'Run']);
  });
});

describe('FlowResultCard', () => {
  it('without optional slots, renders only the label and the title line', () => {
    render(<FlowResultCard colors={COLORS} label="Result" testID="card" title="Awaiting review" />);

    const shown = { head: screen.getByTestId('card-head').textContent, links: screen.queryByTestId('card-links'), reason: screen.queryByTestId('card-reason') };

    expect(shown).toEqual({ head: 'Awaiting review', links: null, reason: null });
  });
});

describe('FlowCheckRow and FlowResultCard padding', () => {
  it('pads a check row with the 4 px row padding top and bottom and 8 px at the sides and lets it fill its slot', () => {
    render(<FlowCheckRow colors={COLORS} status={<span />} testID="row" title="Liveness" />);

    const style = getComputedStyle(screen.getByTestId('row'));

    expect({ v: style.paddingTop, h: style.paddingLeft, grow: style.flexGrow }).toEqual({ v: '4px', h: '8px', grow: '1' });
  });

  it('pads the result card 10 px', () => {
    render(<FlowResultCard colors={COLORS} label="Result" testID="card" title="Applicant result" />);

    const padding = getComputedStyle(screen.getByTestId('card')).paddingTop;

    expect(padding).toBe('10px');
  });
});
