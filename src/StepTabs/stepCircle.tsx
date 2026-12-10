import type React from 'react';

import { StepTabsMarker } from './StepTabsMarker';
import type { StepTab } from './StepTabs';
import type { StepTabsLook } from './StepTabsLook';

export interface StepCirclePaint {
  backgroundColor: string;
  borderColor: string;
}

interface CircleInput {
  tab: StepTab;
  active: boolean;
  activeRingColor: string;
  look: StepTabsLook | undefined;
}

/** The fill and ring of a step circle for the picked marker; the outline marker rings every step in the neutral border. */
export function stepCirclePaintOf({ tab, active, activeRingColor, look }: CircleInput): StepCirclePaint {
  const marker = look?.marker;
  const clear = marker === StepTabsMarker.Ring || marker === StepTabsMarker.Outline;
  const idleRing = marker === StepTabsMarker.Outline && look !== undefined ? look.colors.border : tab.colors.ring;
  return { backgroundColor: clear ? 'transparent' : tab.colors.fill, borderColor: active ? activeRingColor : idleRing };
}

/** The step glyph; an icon given as a function is drawn in the neutral ink. */
export function stepIconOf(tab: StepTab, ink: string): React.ReactNode {
  return typeof tab.icon === 'function' ? tab.icon(ink) : tab.icon;
}
