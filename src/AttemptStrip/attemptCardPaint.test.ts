import type { UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { attemptCardPaint } from './attemptCardPaint';

const theme = {
  colors: { border: 'border', surface: 'surface', textSecondary: 'muted' },
  palette: { primary: { 600: 'primary600' } },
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
