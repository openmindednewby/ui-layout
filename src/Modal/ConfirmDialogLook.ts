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
}
