import { activeInk } from './SectionChips';

const COLORS = { background: 'page', surface: 'surface', text: 'ink' };

describe('activeInk', () => {
  it('with an active chip and an active text colour, uses that colour', () => {
    const active = true;

    const ink = activeInk(active, true, COLORS, 'navy');

    expect(ink).toBe('navy');
  });

  it('with an active dense chip and no active text colour, uses the surface colour', () => {
    const active = true;

    const ink = activeInk(active, true, COLORS);

    expect(ink).toBe('surface');
  });

  it('with a chip at rest, uses the text colour even with an active text colour', () => {
    const active = false;

    const ink = activeInk(active, true, COLORS, 'navy');

    expect(ink).toBe('ink');
  });
});
