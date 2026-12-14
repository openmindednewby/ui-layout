/** Opt-in look of a ConfirmDialog; an omitted field keeps the default (Cancel first, `sm` width, footer stacks on a phone). */
export interface ConfirmDialogLook {
  /** Max width in px; overrides the `sm` preset, the dialog still shrinks to a narrow viewport. */
  maxWidth?: number;
  /** Confirm before Cancel in the button row. */
  confirmFirst?: boolean;
  /** Buttons stay in one start-aligned, wrapping row at every width instead of stacking on a phone. */
  inlineButtons?: boolean;
  /** Gap between buttons in px. */
  buttonGap?: number;
  /** Distance from the viewport top in px; the dialog anchors there instead of centring. */
  top?: number;
  /** Dialog border width in px, in the theme border colour. */
  borderWidth?: number;
  /** Space between the title and the body in px. */
  headerGap?: number;
  /** Button border width in px per button variant. */
  buttonBorderWidthByVariant?: Readonly<Record<string, number>>;
  /** Horizontal padding of both buttons in px. */
  buttonPaddingX?: number;
  /** Minimum width of both buttons in px; 0 lets the label set the width. */
  buttonMinWidth?: number;
}
