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
