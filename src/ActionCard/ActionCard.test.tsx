import { render, screen } from '@testing-library/react';

import { ActionCard } from './ActionCard';

const renderCard = (props: Partial<React.ComponentProps<typeof ActionCard>>): void => {
  render(<ActionCard head={<span>Head</span>} testID="c" {...props} />);
};

describe('ActionCard', () => {
  it('with only a head, renders no meta row, split, button row, details or footer', () => {
    renderCard({});

    const slots = ['c-metarow', 'c-split', 'c-actions', 'c-details', 'c-footer'].map((id) => screen.queryByTestId(id));

    expect(slots).toEqual([null, null, null, null, null]);
  });

  it('with media and facts, puts both cells in one split', () => {
    renderCard({ facts: <span>kv</span>, media: <span>pics</span> });

    const split = screen.getByTestId('c-split');

    expect(split.contains(screen.getByTestId('c-media'))).toBe(true);
    expect(split.contains(screen.getByTestId('c-facts'))).toBe(true);
  });

  it('with only trailing actions, renders the button row', () => {
    renderCard({ trailingActions: <button type="button">Run</button> });

    const row = screen.getByTestId('c-actions');

    expect(row.textContent).toBe('Run');
  });

  it('with a meta aside and no meta text, keeps the meta row without the meta line', () => {
    renderCard({ metaAside: <span>aside</span> });

    const meta = screen.queryByTestId('c-meta');

    expect(meta).toBeNull();
    expect(screen.getByTestId('c-metarow').textContent).toBe('aside');
  });

  it('with details and a footer, renders each in its own band', () => {
    renderCard({ details: <span>more</span>, footer: <span>end</span> });

    const bands = [screen.getByTestId('c-details').textContent, screen.getByTestId('c-footer').textContent];

    expect(bands).toEqual(['more', 'end']);
  });
});
