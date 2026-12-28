import { render, screen } from '@testing-library/react';

import { RuledHeading } from '../RuledHeading/RuledHeading';
import { DecisionBars } from './DecisionBars';

const BARS = [{ key: 'id', label: 'ID', word: 'passed', color: 'green', changed: true }, { key: 'watch', label: 'Watchlist', word: 'failed', color: 'red' }];

describe('DecisionBars', () => {
  it('with two bars, renders one bar per key with its word and the boxed result', () => {
    render(<DecisionBars accessibilityHint="h" accessibilityLabel="l" bars={BARS} resultCaption="Result then" resultValue="Rejected" testID="db" />);

    const texts = [screen.getByTestId('db-id').textContent, screen.getByTestId('db-watch').textContent, screen.getByTestId('db-result').textContent];

    expect(texts).toEqual(['ID passed', 'Watchlist failed', 'Result thenRejected']);
  });

  it('with a bar colour, draws a 4px left edge in that colour', () => {
    render(<DecisionBars accessibilityHint="h" accessibilityLabel="l" bars={BARS} resultCaption="r" resultValue="v" testID="db" />);

    const edge = getComputedStyle(screen.getByTestId('db-watch'));

    expect({ width: edge.borderLeftWidth, color: edge.borderLeftColor }).toEqual({ width: '4px', color: 'rgba(255,0,0,1.00)' });
  });
});

describe('RuledHeading', () => {
  it('with a text, renders it as a header on a 1px top rule', () => {
    render(<RuledHeading testID="rh" text="1 · Diagram" />);

    const head = screen.getByTestId('rh');

    expect({ text: head.textContent, rule: getComputedStyle(head).borderTopWidth, role: head.getAttribute('role') }).toEqual({ text: '1 · Diagram', rule: '1px', role: 'heading' });
  });
});
