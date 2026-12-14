import { render, screen } from '@testing-library/react';

import { AlertBand } from './AlertBand';

const COMPACT = { inlineTitle: true, fontSize: 13, lineHeight: 18.85, paddingX: 10, paddingY: 8, radius: 6, accentWidth: 4 };

describe('AlertBand look', () => {
  it('with the compact look, runs title and reason in one 13 px paragraph inside 8/10 padding and a 4 px start accent', () => {
    render(<AlertBand look={COMPACT} reason="Counsel text is pending" testID="band" title="DRAFT." wide />);

    const band = getComputedStyle(screen.getByTestId('band'));
    const paragraph = screen.getByTestId('band-text');
    expect({ text: paragraph.textContent, size: getComputedStyle(paragraph).fontSize, padV: band.paddingTop, padH: band.paddingRight, accent: band.borderLeftWidth, radius: band.borderTopRightRadius }).toEqual({ text: 'DRAFT. Counsel text is pending', size: '13px', padV: '8px', padH: '10px', accent: '4px', radius: '6px' });
  });

  it('without a look, keeps the stacked 15 title, 12/16 padding and a 1 px border', () => {
    render(<AlertBand reason="Counsel text is pending" testID="band" title="DRAFT." wide />);

    const band = getComputedStyle(screen.getByTestId('band'));
    expect({ title: getComputedStyle(screen.getByText('DRAFT.')).fontSize, padV: band.paddingTop, padH: band.paddingLeft, accent: band.borderLeftWidth }).toEqual({ title: '15px', padV: '12px', padH: '16px', accent: '1px' });
  });
});
