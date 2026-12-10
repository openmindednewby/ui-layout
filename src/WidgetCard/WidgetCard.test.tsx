import { render, screen } from '@testing-library/react';

import { UiProvider } from '@dloizides/ui-feedback';

import { LIGHT_THEME } from '../__testing__/badgeThemes';
import { WidgetCard } from './WidgetCard';

describe('WidgetCard', () => {
  it('with a footer, renders the footer inside the card', () => {
    render(<WidgetCard footer={<span data-testid="bar" />} testID="card" title="Verification"><span /></WidgetCard>);

    const card = screen.getByTestId('card');

    expect(card.contains(screen.getByTestId('bar'))).toBe(true);
  });

  it('with a title, exposes it as the card heading', () => {
    render(<WidgetCard title="Summary"><span /></WidgetCard>);

    const heading = screen.getByRole('heading');

    expect(heading.textContent).toBe('Summary');
  });

  it('with a footer action, sizes the action to its content without a nested border', () => {
    render(<WidgetCard footer={<span data-testid="bar" />} testID="card" title="Verification"><span /></WidgetCard>);

    const footer = getComputedStyle(screen.getByTestId('bar').parentElement as HTMLElement);

    expect({ align: footer.alignItems, border: footer.borderTopWidth }).toEqual({ align: 'flex-start', border: '0px' });
  });

  it('with a theme whose elevated surface is tinted, paints the card with the card surface', () => {
    render(<UiProvider t={(key: string): string => key} theme={LIGHT_THEME}><WidgetCard testID="card" title="Timeline"><span /></WidgetCard></UiProvider>);

    const card = getComputedStyle(screen.getByTestId('card'));

    expect(card.backgroundColor).toBe('rgb(255, 255, 255)');
  });

  it('pads the card 14 px and sets the title at 14 px', () => {
    render(<WidgetCard testID="card" title="Recent activity"><span /></WidgetCard>);

    const look = { pad: getComputedStyle(screen.getByTestId('card')).paddingTop, title: getComputedStyle(screen.getByRole('heading')).fontSize };

    expect(look).toEqual({ pad: '14px', title: '14px' });
  });
});
