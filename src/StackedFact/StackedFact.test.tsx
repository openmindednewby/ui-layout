import { render, screen } from '@testing-library/react';

import { StackedFact } from './StackedFact';

describe('StackedFact', () => {
  it('with a label longer than its box, lets the label break inside the word instead of spilling', () => {
    render(<StackedFact label="Disposition" testID="fact" value="open" />);

    const label = window.getComputedStyle(screen.getByTestId('fact-label'));

    expect([label.overflowWrap, label.wordBreak, label.minWidth]).toEqual(['anywhere', 'break-word', '0px']);
  });
});
