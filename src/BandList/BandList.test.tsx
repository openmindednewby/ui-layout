import { render, screen } from '@testing-library/react';

import { BandList } from './BandList';

const ITEMS = [
  { key: 'fresh', label: 'Under 1 day', value: '411', share: '18%', color: 'rgb(1, 2, 3)' },
  { key: 'late', label: 'Over 7 days', value: '1,253', color: 'rgb(4, 5, 6)' },
];

describe('BandList', () => {
  it('with two bands, renders each value and share keyed by the band key', () => {
    const items = ITEMS;

    render(<BandList items={items} testID="bands" />);

    expect([screen.getByTestId('bands-fresh-value').textContent, screen.getByTestId('bands-fresh-share').textContent, screen.getByTestId('bands-late-value').textContent]).toEqual(['411', '18%', '1,253']);
  });

  it('with no share on a band, leaves the share cell out', () => {
    const items = ITEMS;

    render(<BandList items={items} testID="bands" />);

    expect(screen.queryByTestId('bands-late-share')).toBeNull();
  });

  it('with a colour per band, paints each swatch in its own colour', () => {
    const items = ITEMS;

    render(<BandList items={items} testID="bands" />);

    expect(['bands-fresh-swatch', 'bands-late-swatch'].map((id) => getComputedStyle(screen.getByTestId(id)).backgroundColor)).toEqual(['rgb(1, 2, 3)', 'rgb(4, 5, 6)']);
  });

  it('with a title and a note, shows both around the rows', () => {
    const items = ITEMS;

    render(<BandList items={items} note="What waiting means." testID="bands" title="How long they have waited" />);

    expect(screen.getByTestId('bands').textContent).toMatch(/^How long they have waited[\s\S]*What waiting means\.$/);
  });
});
