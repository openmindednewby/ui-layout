/** Default testIDs — match the apps' existing values so Playwright selectors keep working. */
export const LAYOUT_TEST_IDS = {
  headingText: 'heading-text',
  statusLabel: 'status-label',
  countBadge: 'count-badge',
  splitPanes: 'split-panes',
  stickyPreview: 'sticky-preview',
  pageFrame: 'page-frame',
  upgradePrompt: 'upgrade-prompt',
  upgradePromptCta: 'upgrade-prompt-cta',
  upgradePromptDismiss: 'upgrade-prompt-dismiss',
  modalShell: 'template-modal',
  modalShellClose: 'cancel-button',
  /** Default base testID for the centered `Modal`; ✕ is `modal-close`, backdrop `modal-backdrop`. */
  modal: 'modal',
  sideSheet: 'side-sheet',
  sideDock: 'side-dock',
  bottomSheet: 'bottom-sheet',
  fullPageSheet: 'full-page-sheet',
  /** Default base testID for `ConfirmDialog`; Confirm/Cancel are `confirm-dialog-{confirm,cancel}`. */
  confirmDialog: 'confirm-dialog',
  /** Default base testID for `FormDialog`: `form-dialog`, `form-save`, `form-cancel`. */
  formDialog: 'form',
  accordion: 'accordion',
  /** Default testID for the `BuildInfoFooter` caption (`v<version>`). */
  buildInfoFooter: 'build-info-footer',
  stickyActionBar: 'sticky-action-bar',
  pageHead: 'page-head',
} as const;

/** Window width (px) below which a dialog footer stacks its actions full width. */
export const MODAL_FOOTER_STACK_BELOW = 400;

/** Route the UpgradePrompt CTA navigates to by default (the apps' billing settings path). */
export const DEFAULT_BILLING_ROUTE = '/settings/billing';

/**
 * Every translation key this package resolves through `t(...)` — the host app's i18n contract.
 *
 * WHY THIS EXISTS: the kit is deliberately fallback-free. The neutral default `t` returns the key
 * itself, so a host that forgets a key does not silently show English — it shows the raw dotted
 * name to users, or announces it to screen readers. Without a machine-readable manifest each
 * portal had to hand-maintain its ui-layout key list, and hand-maintained lists rot: one app was
 * found missing 26 kit keys (rendering raw names to users), another had `accordionToggleHint`
 * undefined while `Accordion` was mounted, announcing the raw key to assistive tech.
 *
 * Bind a missing-key guard to this map (the same way apps already bind `TABLE_I18N` /
 * `FILTERS_I18N` from `@dloizides/ui-tables`) and an upgrade can never drift unnoticed. Every
 * `t(...)` call in this package references this map, so it cannot fall out of date.
 */
export const LAYOUT_I18N = {
  /** Placeholder shown by `ModalDropdown` when no option matches the current value. */
  selectPlaceholder: 'common.selectPlaceholder',
  /**
   * Accessible hint on the collapsed (mobile) `Tabs` menu trigger — the button
   * that shows the active section and opens the vertical list of sections.
   */
  tabsMenuHint: 'common.tabsMenuHint',
  /** Accessible name + hint of the modal-variant dropdown's dismiss backdrop. */
  dismissDropdown: 'common.dismissDropdown',
  dismissDropdownHint: 'common.dismissDropdownHint',
  /** Accessible hint on a single dropdown option row. */
  selectOptionHint: 'common.selectOptionHint',
  /** Default accessible hint on an `AccordionItem` header when the caller supplies none. */
  accordionToggleHint: 'common.accordionToggleHint',
  /** Default accessible hint on a `StatusBadge` when the caller supplies none. */
  statusBadgeHint: 'common.statusBadgeHint',
  countBadgeLabel: 'common.countBadgeLabel',
  /** `ModalShell`: accessible name of the dialog when its title is not a plain string. */
  dialog: 'common.dialog',
  /** `ModalShell`: accessible hint on the close button. */
  closeDialogHint: 'common.closeDialogHint',
  /** `ModalShell`: accessible name of the close button. */
  close: 'quizTemplates.cancel',
  /** `ModalShell`: heading fallback when no title is supplied. */
  closeHeading: 'close',
  /** `Modal`: accessible name + web tooltip of the top-right ✕ close button. */
  dialogClose: 'common.close',
  /** `PageFrame` (`enlargeable`): accessible name + hint of the preview that opens the full-size page. */
  pageEnlarge: 'common.pageEnlarge',
  pageEnlargeHint: 'common.pageEnlargeHint',
  /** `ConfirmDialog`: default Confirm button label (overridable via `confirmLabel`) + its hint. */
  confirm: 'common.confirm',
  confirmHint: 'common.confirmHint',
  /** `ConfirmDialog`: default Cancel button label (overridable via `cancelLabel`) + its hint. */
  cancel: 'common.cancel',
  cancelHint: 'common.cancelHint',
  upgradePromptTitle: 'settings.billing.upgradePrompt.title',
  /** Body copy, parameterised: "…requires {{p1}}, you are on {{p2}}." */
  upgradePromptMessage: 'settings.billing.upgradePrompt.message',
  upgradePromptCta: 'settings.billing.upgradePrompt.cta',
  upgradePromptCtaHint: 'settings.billing.upgradePrompt.ctaHint',
  upgradePromptDismiss: 'settings.billing.upgradePrompt.dismiss',
  upgradePromptDismissHint: 'settings.billing.upgradePrompt.dismissHint',
  /** `CopyableId`: the copy control's label in each of its three states, plus its hint. */
  copy: 'common.copy',
  copyHint: 'common.copyHint',
  copied: 'common.copied',
  /**
   * Shown when the clipboard write genuinely failed — non-secure context, denied permission.
   * This string reaching a user is CORRECT behaviour, not a defect: the alternative is them
   * believing they hold an identifier they do not.
   */
  copyFailed: 'common.copyFailed',
  /** `CopyableId`: hint on the value itself, explaining it is shortened for display. */
  copyableIdHint: 'common.copyableIdHint',
  /** `BuildInfoFooter`: accessible hint on the version caption (the visible `v<version>` is the label). */
  buildInfoHint: 'common.buildInfoHint',
} as const;

/*
 * ---------------------------------------------------------------------------
 * Responsive breakpoints + the minimum touch target (mobile-first.md rule 7).
 *
 * These are the ONE source for the numbers the kit and the seven portals change
 * shape at. Before this, four literals existed with no shared source:
 * `MENU_BREAKPOINT` (here), `RAIL_FULL_BREAKPOINT` and
 * `DEFAULT_SEARCH_BREAKPOINT` (`@dloizides/ui-nav`) and `MOBILE_BREAKPOINT`
 * (nextgame-web's D1 theme). Three of them agreed at 768 by coincidence rather
 * than by reference, and each was named after its CALL SITE, which is exactly
 * why nobody noticed they were the same rule.
 *
 * The two breakpoints are deliberately DIFFERENT numbers and must stay so: they
 * answer different questions. Collapsing them into one would move type on every
 * portal.
 * ---------------------------------------------------------------------------
 */

/**
 * Viewport width (px) below which the TYPE ramp drops to its mobile sizes.
 *
 * Typography, not layout. A type scale steps down earlier than a column layout
 * collapses because a 44px display line is unreadable on a phone long before a
 * two-column grid stops fitting. nextgame-web's D1 ramp (`typeStyle`) is the
 * only implementation today; the number lives here so the next one reuses it.
 */
export const TYPE_SCALE_BREAKPOINT = 600;

/**
 * Viewport width (px) at/above which LAYOUT keeps its wide form: the inline
 * anchored dropdown menu, the horizontal tab row, the persistent nav rail, the
 * inline sidebar search field. Below it each collapses to its phone affordance.
 *
 * This is the value `MENU_BREAKPOINT`, `RAIL_FULL_BREAKPOINT` and
 * `DEFAULT_SEARCH_BREAKPOINT` each hard-coded independently.
 */
export const LAYOUT_COLLAPSE_BREAKPOINT = 768;

/**
 * Viewport width (px) below which a header stacks its identity block (name,
 * email, account) on its own full-width row under the bar, so long text wraps
 * by word instead of in a narrow column (TEXT-FIT-1).
 */
export const HEADER_STACK_BREAKPOINT = 400;

/**
 * Minimum interactive hit box, in CSS px, on BOTH axes — measured on the box,
 * never on the glyph inside it. WCAG 2.5.5 / mobile-first.md.
 */
export const MIN_TARGET_PX = 44;
