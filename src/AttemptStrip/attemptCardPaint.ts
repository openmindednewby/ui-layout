import type { UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';

type Scale = Record<string, string | undefined>;

const RULE_STEP = '600';
const TINT_STEP = '50';

export interface AttemptCardPaint {
  borderColor: string;
  borderTopColor: string;
  backgroundColor: string;
}

function scaleOf(theme: UiTheme, tone: BadgeTone): Scale | undefined {
  const semantic: Record<string, Scale | undefined> = theme.semantic;
  if (tone === BadgeTone.Danger) return semantic.error;
  if (tone === BadgeTone.Success) return semantic.success;
  if (tone === BadgeTone.Warning) return semantic.warning;
  if (tone === BadgeTone.Info) return semantic.info ?? theme.palette.primary;
  return undefined;
}

/** Border, top rule and fill of one attempt card; neutral or an unknown scale falls back to the theme's border and surface. */
export function attemptCardPaint(theme: UiTheme, tone: BadgeTone, tinted: boolean): AttemptCardPaint {
  const scale = scaleOf(theme, tone);
  const rule = scale?.[RULE_STEP] ?? theme.colors.textSecondary;
  const tint = tinted ? scale?.[TINT_STEP] : undefined;
  return { borderColor: theme.colors.border, borderTopColor: rule, backgroundColor: tint ?? theme.colors.surface };
}

const SELECTED_FILL_STEP = '50';
const SELECTED_RING_STEP = '400';

export interface AttemptCardPress {
  selected: boolean;
  hovered: boolean;
  ringColor?: string;
}

/** Fill and ring of a pressable card: a selected card takes the info tint and the given ring or the info ring, a hovered one the page background. */
export function attemptCardPressPaint(theme: UiTheme, press: AttemptCardPress): Partial<AttemptCardPaint> {
  if (press.selected) {
    const scale = scaleOf(theme, BadgeTone.Info);
    return { backgroundColor: scale?.[SELECTED_FILL_STEP] ?? theme.colors.background, borderColor: press.ringColor ?? scale?.[SELECTED_RING_STEP] ?? theme.colors.text };
  }
  return press.hovered ? { backgroundColor: theme.colors.background } : {};
}
