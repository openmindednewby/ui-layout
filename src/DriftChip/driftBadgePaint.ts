import type { UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { resolveToneColors } from '../StatusBadge/toneColors';

type Scale = Record<string, string | undefined>;

const FILL_STEP = '100';
const INK_STEP = '900';

/** The drift badge's light warning fill and deep ink; a theme without both steps uses the solid warning tone. */
export function driftBadgePaint(theme: UiTheme): { color: string; backgroundColor: string } {
  const semantic: Record<string, Scale | undefined> = theme.semantic;
  const fill = semantic.warning?.[FILL_STEP];
  const ink = semantic.warning?.[INK_STEP];
  if (fill !== undefined && ink !== undefined) return { color: ink, backgroundColor: fill };
  return resolveToneColors(theme, BadgeTone.Warning);
}
