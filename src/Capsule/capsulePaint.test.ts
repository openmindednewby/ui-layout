import { CapsuleTone } from './CapsuleTone';
import { resolveCapsulePaint } from './capsulePaint';
import { LIGHT_THEME } from '../__testing__/badgeThemes';

import type { UiTheme } from '@dloizides/ui-feedback';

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

  it('when selected, paints the info tint, an accent edge and semibold text', () => {
    const selected = true;

    const paint = resolveCapsulePaint(LIGHT_THEME, CapsuleTone.Neutral, selected);

    expect(paint).toEqual({ backgroundColor: '#2563eb1a', borderColor: '#2563eb', color: '#1d4ed8', iconColor: '#2563eb', fontWeight: '600' });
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
