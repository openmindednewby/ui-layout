import { render, screen } from '@testing-library/react';

import { StickySectionCard } from './StickySectionCard';

const GROUND = 'rgb(232, 236, 241)';

const styleOf = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));

describe('StickySectionCard', () => {
  it('with a ground, paints the card and its band with it inside a 1 px border and 8 px radius', () => {
    render(<StickySectionCard ground={GROUND} label="Liveness" testID="sec"><span /></StickySectionCard>);

    const look = { card: styleOf('sec').backgroundColor, band: styleOf('sec-band').backgroundColor, border: styleOf('sec').borderTopWidth, radius: styleOf('sec').borderTopLeftRadius };

    expect(look).toEqual({ card: GROUND, band: GROUND, border: '1px', radius: '8px' });
  });

  it('with a sticky top, pins the band that far below the page top', () => {
    render(<StickySectionCard ground={GROUND} label="Liveness" stickyTop={72} testID="sec"><span /></StickySectionCard>);

    const band = { position: styleOf('sec-band').position, top: styleOf('sec-band').top };

    expect(band).toEqual({ position: 'sticky', top: '72px' });
  });

  it('with a status node, shows it in the band beside the heading', () => {
    render(<StickySectionCard ground={GROUND} label="Liveness" status={<span data-testid="chip">Passed</span>} testID="sec"><span /></StickySectionCard>);

    const parts = { heading: screen.getByRole('heading').textContent, chipInBand: screen.getByTestId('sec-band').contains(screen.getByTestId('chip')) };

    expect(parts).toEqual({ heading: 'Liveness', chipInBand: true });
  });

  it('with a native id, puts it on the card so a strip anchor can scroll to it', () => {
    render(<StickySectionCard ground={GROUND} label="Liveness" nativeID="check-liveness" testID="sec"><span /></StickySectionCard>);

    const id = screen.getByTestId('sec').id;

    expect(id).toBe('check-liveness');
  });
});
