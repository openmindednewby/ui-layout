/** Title size of a dialog: `md` (default) is the 16 px heading, `lg` an 18 px title. */
export type ModalTitleSize = 'md' | 'lg';

/** Opt-in look of a dialog; an omitted field keeps the default. */
export interface ModalLook {
  /** Max width in px; overrides the `size` preset, the dialog still shrinks to a narrow viewport. */
  maxWidth?: number;
  titleSize?: ModalTitleSize;
  /** Footer buttons stay in one start-aligned, wrapping row at every width instead of stacking on a phone. */
  footerInline?: boolean;
  /** Gap between footer buttons in px. */
  footerGap?: number;
  /** Distance from the viewport top in px; the dialog anchors there instead of centring. */
  top?: number;
  /** Border width in px, drawn in the theme border colour. */
  borderWidth?: number;
  /** Space between the header and the body in px. */
  headerGap?: number;
}
