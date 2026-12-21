import type { FoldArrow } from './FoldArrow';

/** The fold arrow; a part left out keeps the default (`Flip`, secondary text colour). */
export interface FoldArrowLook {
  kind?: FoldArrow;
  color?: string;
}

/** Body padding in px; an axis left out keeps the variant's own. `bottom` is the space under the content. */
export interface AccordionBodyInset {
  x?: number;
  bottom?: number;
}

/** Opt-in look of one item. The arrow applies to the `plain` variant. */
export interface AccordionItemLook {
  arrow?: FoldArrowLook;
  bodyInset?: AccordionBodyInset;
}
