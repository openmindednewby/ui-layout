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

/** The theme a capsule reads: the shared UI theme plus the optional divider and semantic text inks. */
export type CapsuleTheme = UiTheme & {
  colors: UiTheme['colors'] & { divider?: string };
  semanticText?: Partial<Record<'success' | 'warning' | 'error' | 'info', string>>;
};

type Scale = Record<string, string | undefined>;
type TextKey = 'success' | 'warning' | 'error' | 'info';

const TEXT_KEY: Partial<Record<CapsuleTone, TextKey>> = {
  [CapsuleTone.Bad]: 'error',
  [CapsuleTone.Good]: 'success',
  [CapsuleTone.Warn]: 'warning',
  [CapsuleTone.Info]: 'info',
};

function scaleFor(theme: CapsuleTheme, tone: CapsuleTone): Scale | undefined {
  const semantic: Record<string, Scale | undefined> = theme.semantic;
  const key = TEXT_KEY[tone];
  if (key === undefined) return undefined;
  if (tone === CapsuleTone.Info) return semantic.info ?? theme.palette.primary;
  return semantic[key];
}

function firstReadable(inks: (string | undefined)[], fill: string, ratio: number, fallback: string): string {
  return inks.find((ink): ink is string => ink !== undefined && isHexColor(ink) && meetsContrast(ink, fill, ratio)) ?? fallback;
}

function edgeOf(theme: CapsuleTheme): string {
  return theme.colors.divider ?? theme.colors.border;
}

function neutralPaint(theme: CapsuleTheme): CapsulePaint {
  const { colors } = theme;
  return { backgroundColor: colors.surfaceElevated, borderColor: edgeOf(theme), color: colors.text, iconColor: colors.text, fontWeight: REGULAR };
}

/** Tint, edge, ink and icon colour for a capsule; selected paints the primary tint with an accent edge, the deeper primary ink and semibold text. */
export function resolveCapsulePaint(theme: CapsuleTheme, tone: CapsuleTone, selected: boolean): CapsulePaint {
  const scale: Scale | undefined = selected ? theme.palette.primary : scaleFor(theme, tone);
  const main = scale?.[UI_MAIN_STEP];
  const deep = scale?.[UI_DEEP_STEP];
  if (main === undefined || !isHexColor(main) || !isHexColor(theme.colors.surface)) return neutralPaint(theme);
  const opaqueMain = mixHex(main, main, 1);
  const seenFill = mixHex(main, theme.colors.surface, TINT_SHARE);
  const textKey = selected ? undefined : TEXT_KEY[tone];
  const color = firstReadable([textKey === undefined ? undefined : theme.semanticText?.[textKey], deep], seenFill, AA_NORMAL_TEXT_RATIO, theme.colors.text);
  const iconInks = tone === CapsuleTone.Good && !selected ? [deep, main] : [main, deep];
  return {
    backgroundColor: `${opaqueMain}${TINT_ALPHA}`,
    borderColor: selected ? opaqueMain : edgeOf(theme),
    color,
    iconColor: firstReadable(iconInks, seenFill, AA_NON_TEXT_RATIO, color),
    fontWeight: selected ? SEMIBOLD : REGULAR,
  };
}
