import { CapsuleTone } from './CapsuleTone';
import { resolveCapsulePaint, type CapsuleTheme } from './capsulePaint';
import { LIGHT_THEME } from '../__testing__/badgeThemes';

import type { UiTheme } from '@dloizides/ui-feedback';

const INK_THEME: CapsuleTheme = {
  ...LIGHT_THEME,
  colors: { ...LIGHT_THEME.colors, divider: '#e6e9f0' },
  semanticText: { success: '#087453', warning: '#8f5106', error: '#991b1b', info: '#0e5a7e' },
};

describe('resolveCapsulePaint', () => {
  it('with the neutral tone, keeps the raised surface, the edge colour and the body ink', () => {
    const tone = CapsuleTone.Neutral;

    const paint = resolveCapsulePaint(LIGHT_THEME, tone, false);

    expect(paint).toEqual({ backgroundColor: '#f4f4f5', borderColor: '#d4d4d8', color: '#18181b', iconColor: '#18181b', fontWeight: '400' });
  });

  it('with the bad tone, draws the main step at 10% alpha, the deep step as ink and the main step as icon', () => {
    const tone = CapsuleTone.Bad;

    const paint = resolveCapsulePaint(LIGHT_THEME, tone, false);

    expect(paint).toEqual({ backgroundColor: '#dc26261a', borderColor: '#d4d4d8', color: '#b91c1c', iconColor: '#dc2626', fontWeight: '400' });
  });

  it.each([
    [CapsuleTone.Good, '#087453'],
    [CapsuleTone.Warn, '#8f5106'],
    [CapsuleTone.Bad, '#991b1b'],
    [CapsuleTone.Info, '#0e5a7e'],
  ])('with semantic text inks and the %s tone, draws the label in its semantic text ink', (tone, ink) => {
    const theme = INK_THEME;

    const paint = resolveCapsulePaint(theme, tone, false);

    expect(paint.color).toBe(ink);
  });

  it.each([CapsuleTone.Neutral, CapsuleTone.Good, CapsuleTone.Info])('with a divider token and the %s tone, draws the edge in the divider', (tone) => {
    const theme = INK_THEME;

    const paint = resolveCapsulePaint(theme, tone, false);

    expect(paint.borderColor).toBe('#e6e9f0');
  });

  it('with the good tone, draws the icon in the deep green', () => {
    const tone = CapsuleTone.Good;

    const paint = resolveCapsulePaint(LIGHT_THEME, tone, false);

    expect(paint.iconColor).toBe('#15803d');
  });

  it('when selected, paints the primary tint and edge with the deeper primary ink and semibold text', () => {
    const theme: UiTheme = { ...LIGHT_THEME, palette: { primary: { '500': '#0a7aac', '700': '#0e5a7e' } } };

    const paint = resolveCapsulePaint(theme, CapsuleTone.Neutral, true);

    expect(paint).toEqual({ backgroundColor: '#0a7aac1a', borderColor: '#0a7aac', color: '#0e5a7e', iconColor: '#0a7aac', fontWeight: '600' });
  });

  it('with the info tone, paints the info scale tint with its deeper ink', () => {
    const theme: UiTheme = { ...LIGHT_THEME, palette: { primary: { '500': '#0a7aac', '700': '#0e5a7e' } } };

    const paint = resolveCapsulePaint(theme, CapsuleTone.Info, false);

    expect({ fill: paint.backgroundColor, ink: paint.color }).toEqual({ fill: '#2563eb1a', ink: '#1d4ed8' });
  });

  it('with a main step too light to read on the tint, draws the icon in the deep step', () => {
    const theme: UiTheme = { ...LIGHT_THEME, semantic: { ...LIGHT_THEME.semantic, warning: { '500': '#fbbf24', '700': '#92400e' } } };

    const paint = resolveCapsulePaint(theme, CapsuleTone.Warn, false);

    expect(paint.iconColor).toBe('#92400e');
  });

  it('with a tone scale that is not hex, falls back to the neutral paint', () => {
    const theme: UiTheme = { ...LIGHT_THEME, semantic: { ...LIGHT_THEME.semantic, success: { '500': 'var(--ok)', '700': 'var(--ok-deep)' } } };

    const paint = resolveCapsulePaint(theme, CapsuleTone.Good, false);

    expect(paint).toEqual(resolveCapsulePaint(theme, CapsuleTone.Neutral, false));
  });
});
