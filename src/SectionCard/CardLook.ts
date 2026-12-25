import { createContext, useContext } from 'react';

import { CONTROL_ROW_PADDING_PX } from '@dloizides/design-tokens';

/** Corner radius of a card: `md` (default) is 8 px, `lg` is 12 px. */
export type CardRadius = 'md' | 'lg';

/** Inner padding of a card: `md` (default) is 16 px, `snug` is 14 px, `none` lets rows run to the edge. */
export type CardPadding = 'md' | 'snug' | 'none';

/** Title size of a card: `md` (default) keeps the part's own size, `sm` is 14 px. */
export type CardTitleSize = 'md' | 'sm';

/** Fill of a card, a theme colour slot: `surface` (default), `elevated` or `background`. */
export type CardSurface = 'surface' | 'elevated' | 'background';

/** Opt-in look of a bordered card; an omitted field keeps the default. */
export interface CardLook {
  radius?: CardRadius;
  padding?: CardPadding;
  titleSize?: CardTitleSize;
  /** Space between the title and the content, and between the rows, in px; omitted, the part keeps its own. */
  gap?: number;
  /** Padding above and below in px; it wins over `padding`. */
  paddingY?: number;
  surface?: CardSurface;
}

/** The theme colours a card fill is chosen from. */
export interface CardSurfaceColors {
  surface: string;
  surfaceElevated: string;
  background: string;
}

const RADIUS_PX: Record<CardRadius, number> = { md: 8, lg: 12 };
const PADDING_PX: Record<CardPadding, number> = { md: 16, snug: 14, none: 0 };
const SMALL_TITLE_PX = 14;

/** The look handed down by a block (FilesNotesHistory) to the cards inside it. */
export const CardLookContext = createContext<CardLook | undefined>(undefined);

/** The card's own look, else the look of the block around it, else none. */
export const useCardLook = (look: CardLook | undefined): CardLook | undefined => {
  const inherited = useContext(CardLookContext);
  return look ?? inherited;
};

/** Box overrides for a look; empty when the look keeps the defaults. */
export const cardBoxStyle = (look: CardLook | undefined): { borderRadius?: number; padding?: number; paddingVertical?: number; gap?: number; overflow?: 'hidden' } => ({
  ...(look?.radius === undefined ? {} : { borderRadius: RADIUS_PX[look.radius] }),
  ...(look?.padding === undefined ? {} : { padding: PADDING_PX[look.padding] }),
  ...(look?.padding === 'none' ? { gap: 0, overflow: 'hidden' as const } : {}),
  ...(look?.gap === undefined ? {} : { gap: look.gap }),
  ...(look?.paddingY === undefined ? {} : { paddingVertical: look.paddingY }),
});

/** Fill colour for a look; the theme surface when the look keeps the default. */
export const cardSurfaceColor = (look: CardLook | undefined, colors: CardSurfaceColors): string => {
  if (look?.surface === 'elevated') return colors.surfaceElevated;
  if (look?.surface === 'background') return colors.background;
  return colors.surface;
};

/** Title override for a look; empty when the look keeps the default size. */
export const cardTitleStyle = (look: CardLook | undefined): { fontSize?: number } =>
  look?.titleSize === 'sm' ? { fontSize: SMALL_TITLE_PX } : {};

const INSET_ROW_PADDING_Y = CONTROL_ROW_PADDING_PX;

/** Padding of the row inside an inset card: 8 px above and below, none at the sides. */
export const cardInsetRowStyle = (): { paddingVertical: number } => ({ paddingVertical: INSET_ROW_PADDING_Y });
