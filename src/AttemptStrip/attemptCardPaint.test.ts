import type { UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { attemptCardPaint, attemptCardPressPaint } from './attemptCardPaint';

const theme = {
  colors: { background: 'page', border: 'border', surface: 'surface', text: 'ink', textSecondary: 'muted' },
  palette: { primary: { 50: 'primary50', 400: 'primary400', 600: 'primary600' } },
  semantic: { error: { 50: 'error50', 600: 'error600' }, success: { 600: 'success600' }, warning: {} },
} as unknown as UiTheme;

describe('attemptCardPaint', () => {
  it('with a passed tone, puts the success step on the top rule over the plain surface', () => {
    const paint = attemptCardPaint(theme, BadgeTone.Success, false);

    expect(paint).toEqual({ borderColor: 'border', borderTopColor: 'success600', backgroundColor: 'surface' });
  });

  it('with a tinted danger tone, fills the card with the light error step', () => {
    const paint = attemptCardPaint(theme, BadgeTone.Danger, true);

    expect(paint.backgroundColor).toBe('error50');
  });

  it('with a neutral tone, uses the muted ink for the rule', () => {
    const paint = attemptCardPaint(theme, BadgeTone.Neutral, true);

    expect(paint).toEqual({ borderColor: 'border', borderTopColor: 'muted', backgroundColor: 'surface' });
  });

  it('with a scale missing the step, falls back to the muted rule', () => {
    const paint = attemptCardPaint(theme, BadgeTone.Warning, false);

    expect(paint.borderTopColor).toBe('muted');
  });
});

describe('attemptCardPressPaint', () => {
  it('with a selected card, fills it with the light info step and rings it with the mid step', () => {
    const press = { selected: true, hovered: true };

    const paint = attemptCardPressPaint(theme, press);

    expect(paint).toEqual({ backgroundColor: 'primary50', borderColor: 'primary400' });
  });

  it('with a selected card and a ring colour, rings it with that colour and keeps the info fill', () => {
    const press = { selected: true, hovered: false, ringColor: 'consumerRing' };

    const paint = attemptCardPressPaint(theme, press);

    expect(paint).toEqual({ backgroundColor: 'primary50', borderColor: 'consumerRing' });
  });

  it('with a ring colour on a card that is not selected, leaves the border untouched', () => {
    const press = { selected: false, hovered: false, ringColor: 'consumerRing' };

    const paint = attemptCardPressPaint(theme, press);

    expect(paint).toEqual({});
  });

  it('with a hovered card that is not selected, fills it with the page background only', () => {
    const press = { selected: false, hovered: true };

    const paint = attemptCardPressPaint(theme, press);

    expect(paint).toEqual({ backgroundColor: 'page' });
  });

  it('with a card at rest, leaves the tone paint untouched', () => {
    const press = { selected: false, hovered: false };

    const paint = attemptCardPressPaint(theme, press);

    expect(paint).toEqual({});
  });
});
