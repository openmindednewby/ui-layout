import { AA_NORMAL_TEXT_RATIO, UI_DEEP_STEP, UI_MAIN_STEP, UI_TINT_STEP, canCarryAccessibleInk, isHexColor, meetsContrast, resolveOnBrand } from '@dloizides/design-tokens';
import type { UiTheme, UiThemeColors } from '@dloizides/ui-feedback';

import { BadgeTone } from './BadgeTone';
import { mixHex } from './mixHex';

export interface ToneColors {
  color: string;
  backgroundColor: string;
}

type Scale = Record<string, string | undefined>;

function scaleFor(theme: UiTheme, tone: BadgeTone): Scale | undefined {
  const semantic: Record<string, Scale | undefined> = theme.semantic;
  if (tone === BadgeTone.Danger) return theme.semantic.error;
  if (tone === BadgeTone.Success) return semantic.success;
  if (tone === BadgeTone.Warning) return semantic.warning;
  if (tone === BadgeTone.Info) return semantic.info ?? theme.palette.primary;
  return undefined;
}

function readableInk(fill: string | undefined): string | null {
  if (fill === undefined || !isHexColor(fill) || !canCarryAccessibleInk(fill)) return null;
  return resolveOnBrand(fill);
}

function neutralColors(colors: UiThemeColors): ToneColors {
  return { color: colors.text, backgroundColor: colors.surfaceElevated };
}

/** Fill and ink (>= 4.5:1 on the fill) for a tone; a tone no theme fill can carry falls back to neutral. */
export function resolveToneColors(theme: UiTheme, tone: BadgeTone): ToneColors {
  const scale = scaleFor(theme, tone);
  if (scale === undefined) return neutralColors(theme.colors);
  for (const fill of [scale[UI_MAIN_STEP], scale[UI_DEEP_STEP]]) {
    const ink = readableInk(fill);
    if (ink !== null && fill !== undefined) return { color: ink, backgroundColor: fill };
  }
  return neutralColors(theme.colors);
}

const TINT_STEPS = ['50', UI_TINT_STEP];
const MIX_SHARE = 0.14;

function inkOn(fill: string, scale: Scale, fallback: string): string {
  const inks = [scale[UI_DEEP_STEP], scale[UI_MAIN_STEP], fallback];
  return inks.find((ink): ink is string => ink !== undefined && isHexColor(ink) && meetsContrast(ink, fill, AA_NORMAL_TEXT_RATIO)) ?? fallback;
}

/** Light tint fill (step 50, else 100, else the main step mixed into the surface) with an ink that reads on it; a tone with no hex scale falls back to the solid tone colours. */
export function resolveTintColors(theme: UiTheme, tone: BadgeTone): ToneColors {
  const scale = scaleFor(theme, tone);
  const main = scale?.[UI_MAIN_STEP];
  if (scale === undefined || main === undefined || !isHexColor(main) || !isHexColor(theme.colors.surface)) return resolveToneColors(theme, tone);
  const fill = TINT_STEPS.map((step) => scale[step]).find((step): step is string => step !== undefined && isHexColor(step)) ?? mixHex(main, theme.colors.surface, MIX_SHARE);
  return { color: inkOn(fill, scale, theme.colors.text), backgroundColor: fill };
}
