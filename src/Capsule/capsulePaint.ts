import { AA_NON_TEXT_RATIO, AA_NORMAL_TEXT_RATIO, UI_DEEP_STEP, UI_MAIN_STEP, isHexColor, meetsContrast } from '@dloizides/design-tokens';
import type { UiTheme } from '@dloizides/ui-feedback';

import { mixHex } from '../StatusBadge/mixHex';

import { CapsuleTone } from './CapsuleTone';

const TINT_SHARE = 0.1;
const TINT_ALPHA = '1a';
const REGULAR = '400';
const SEMIBOLD = '600';

/** Resolved colours and weight of one capsule. */
export interface CapsulePaint {
  backgroundColor: string;
  borderColor: string;
  color: string;
  iconColor: string;
  fontWeight: '400' | '600';
}

type Scale = Record<string, string | undefined>;

function scaleFor(theme: UiTheme, tone: CapsuleTone): Scale | undefined {
  const semantic: Record<string, Scale | undefined> = theme.semantic;
  if (tone === CapsuleTone.Bad) return theme.semantic.error;
  if (tone === CapsuleTone.Good) return semantic.success;
  if (tone === CapsuleTone.Warn) return semantic.warning;
  if (tone === CapsuleTone.Info) return semantic.info ?? theme.palette.primary;
  return undefined;
}

function firstReadable(inks: (string | undefined)[], fill: string, ratio: number, fallback: string): string {
  return inks.find((ink): ink is string => ink !== undefined && isHexColor(ink) && meetsContrast(ink, fill, ratio)) ?? fallback;
}

function neutralPaint(theme: UiTheme): CapsulePaint {
  const { colors } = theme;
  return { backgroundColor: colors.surfaceElevated, borderColor: colors.border, color: colors.text, iconColor: colors.text, fontWeight: REGULAR };
}

/** Tint, edge, ink and icon colour for a capsule; selected paints the info tone with an accent edge and semibold text. */
export function resolveCapsulePaint(theme: UiTheme, tone: CapsuleTone, selected: boolean): CapsulePaint {
  const scale = scaleFor(theme, selected ? CapsuleTone.Info : tone);
  const main = scale?.[UI_MAIN_STEP];
  const deep = scale?.[UI_DEEP_STEP];
  if (main === undefined || !isHexColor(main) || !isHexColor(theme.colors.surface)) return neutralPaint(theme);
  const opaqueMain = mixHex(main, main, 1);
  const seenFill = mixHex(main, theme.colors.surface, TINT_SHARE);
  const color = firstReadable([deep], seenFill, AA_NORMAL_TEXT_RATIO, theme.colors.text);
  return {
    backgroundColor: `${opaqueMain}${TINT_ALPHA}`,
    borderColor: selected ? opaqueMain : theme.colors.border,
    color,
    iconColor: firstReadable([main, deep], seenFill, AA_NON_TEXT_RATIO, color),
    fontWeight: selected ? SEMIBOLD : REGULAR,
  };
}
