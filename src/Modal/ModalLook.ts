/** Title size of a dialog: `md` (default) is the 16 px heading, `lg` an 18 px title. */
export type ModalTitleSize = 'md' | 'lg';

/** Opt-in look of a dialog; an omitted field keeps the default. */
export interface ModalLook {
  /** Max width in px; overrides the `size` preset, the dialog still shrinks to a narrow viewport. */
  maxWidth?: number;
  titleSize?: ModalTitleSize;
}
