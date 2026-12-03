import { AA_NORMAL_TEXT_RATIO, contrastRatio, PRESETS, toUiTheme, type UiColorScale, type UiThemeConfig } from '@dloizides/design-tokens';

import { alertBandColorsOf } from '../AlertBand/AlertBand';

import { resolveBannerColors } from './bannerColors';
import { BannerTone } from './BannerTone';

const MAX_WASH_RATIO = 2;

function flatten(theme: UiThemeConfig): UiThemeConfig {
  const flat = (scale: UiColorScale): UiColorScale => ({ '100': scale['500'], '500': scale['500'], '700': scale['500'] });
  const { error, info, success } = theme.semantic;
  return { ...theme, semantic: { error: flat(error), info: flat(info ?? error), success: flat(success ?? error) } };
}

const CASES = Object.entries(PRESETS).flatMap(([name, tokens]) =>
  (['light', 'dark'] as const).flatMap((mode) =>
    [BannerTone.Info, BannerTone.Success].flatMap((tone): Array<[string, UiThemeConfig, BannerTone]> => {
      const theme = toUiTheme(tokens, mode);
      return [[`${name} ${mode} ${tone}`, theme, tone], [`${name} ${mode} ${tone} flat scale`, flatten(theme), tone]];
    }),
  ),
);

describe('resolveBannerColors contrast per theme', () => {
  it.each(CASES)('with %s, keeps the ink at 4.5:1 on the fill', (_name, theme, tone) => {
    const colors = resolveBannerColors(theme, tone);

    expect(contrastRatio(colors.ink, colors.fill)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(CASES)('with %s, fills with a wash close to the surface, not the full tone colour', (_name, theme, tone) => {
    const colors = resolveBannerColors(theme, tone);

    expect(contrastRatio(colors.fill, theme.colors.surface)).toBeLessThan(MAX_WASH_RATIO);
  });

  it.each(CASES)('with %s, keeps the alert band reason line at 4.5:1 on the fill', (_name, theme, tone) => {
    const colors = alertBandColorsOf(theme, tone);

    expect(contrastRatio(colors.muted, colors.background)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});
