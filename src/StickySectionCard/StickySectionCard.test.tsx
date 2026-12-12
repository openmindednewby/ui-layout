import { render, screen } from '@testing-library/react';

import { StickySectionCard } from './StickySectionCard';

const GROUND = 'rgb(232, 236, 241)';

const styleOf = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));

describe('StickySectionCard', () => {
  it('with a ground, paints the card and its band with it inside a 1 px border and 8 px radius', () => {
    render(<StickySectionCard ground={GROUND} label='Liveness' testID='sec'><span /></StickySectionCard>);

    const look = { card: styleOf('sec').backgroundColor, band: styleOf('sec-band').backgroundColor, border: styleOf('sec').borderTopWidth, radius: styleOf('sec').borderTopLeftRadius };

    expect(look).toEqual({ card: GROUND, band: GROUND, border: '1px', radius: '8px' });
  });

  it('with a sticky top, pins the band that far below the page top', () => {
    render(<StickySectionCard ground={GROUND} label='Liveness' stickyTop={72} testID='sec'><span /></StickySectionCard>);

    const band = { position: styleOf('sec-band').position, top: styleOf('sec-band').top };

    expect(band).toEqual({ position: 'sticky', top: '72px' });
  });

  it('with a status node, shows it in the band beside the heading', () => {
    render(<StickySectionCard ground={GROUND} label='Liveness' status={<span data-testid='chip'>Passed</span>} testID='sec'><span /></StickySectionCard>);

    const parts = { heading: screen.getByRole('heading').textContent, chipInBand: screen.getByTestId('sec-band').contains(screen.getByTestId('chip')) };

    expect(parts).toEqual({ heading: 'Liveness', chipInBand: true });
  });

  it('with a native id, puts it on the card so a strip anchor can scroll to it', () => {
    render(<StickySectionCard ground={GROUND} label='Liveness' nativeID='check-liveness' testID='sec'><span /></StickySectionCard>);

    const id = screen.getByTestId('sec').id;

    expect(id).toBe('check-liveness');
  });

  it('with a lift, drops the border, rounds 10 px and casts the edge and soft shadow', () => {
    render(<StickySectionCard ground={GROUND} label='Liveness' lift={{ edge: 'rgb(182, 192, 204)', shadow: 'rgba(15, 23, 42, 0.22)' }} testID='sec'><span /></StickySectionCard>);

    const look = { border: styleOf('sec').borderTopColor, radius: styleOf('sec').borderTopLeftRadius, bandRadius: styleOf('sec-band').borderTopLeftRadius, shadow: styleOf('sec').boxShadow };

    expect(look).toEqual({ border: 'rgba(0,0,0,0.00)', radius: '10px', bandRadius: '10px', shadow: '0 6px 0 -2px rgb(182, 192, 204), 0 10px 24px rgba(15, 23, 42, 0.22)' });
  });

  it('with a bar, fills the band and sets the title in the bar ink without a rule or capitals', () => {
    render(<StickySectionCard bar={{ ground: 'rgb(30, 41, 59)', ink: 'rgb(248, 250, 252)' }} ground={GROUND} label='Liveness' testID='sec'><span /></StickySectionCard>);

    const look = { band: styleOf('sec-band').backgroundColor, rule: styleOf('sec-band').borderBottomWidth, ink: styleOf('sec-label').color, caps: styleOf('sec-label').textTransform, size: styleOf('sec-label').fontSize };

    expect(look).toEqual({ band: 'rgb(30, 41, 59)', rule: '0px', ink: 'rgb(248, 250, 252)', caps: 'none', size: '15px' });
  });
});
