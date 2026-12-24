/**
 * ConfirmDialog — a confirm/cancel popup built ON {@link Modal}, for the "are you sure?" moment.
 *
 * Replaces per-app inline confirms (e.g. kefi-web's inline attendee-delete row) with one shared,
 * themed dialog reused across every portal. Renders the `message` in the body and a Cancel + Confirm
 * button row (from `@dloizides/ui-buttons`) in the footer. When `destructive` is set the Confirm
 * button uses the `danger` variant — the red, irreversible-action treatment.
 *
 * SAFE BY DEFAULT: Cancel is FIRST in the DOM, so the web focus trap lands on it — a keyboard user
 * never has a destructive Confirm pre-focused. Cancel, the backdrop, and Escape all call `onCancel`;
 * the ✕ is hidden (the explicit Cancel is the dismiss affordance). While `busy`, Confirm shows its
 * spinner and Cancel is disabled, so a slow delete cannot be fired twice or cancelled mid-flight.
 */
import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { ConfirmDialogFocus } from './ConfirmDialogFocus';
import type { ConfirmDialogLook } from './ConfirmDialogLook';
import { Modal } from './Modal';
import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';

const MESSAGE_FONT_SIZE = 14;
const MESSAGE_LINE_HEIGHT = 20;
const SLOT_GAP = 12;

const styles = StyleSheet.create({
  message: { fontSize: MESSAGE_FONT_SIZE, lineHeight: MESSAGE_LINE_HEIGHT },
  slot: { marginTop: SLOT_GAP },
});

export interface ConfirmDialogProps {
  /** Whether the dialog is shown. */
  visible: boolean;
  /** Header title, e.g. "Remove attendee?". */
  title: string;
  /** Body copy, e.g. "This can't be undone."; omitted renders no message line. */
  message?: string;
  /** Confirm button label. Defaults to the host's `common.confirm` translation. */
  confirmLabel?: string;
  /** Cancel button label. Defaults to the host's `common.cancel` translation. */
  cancelLabel?: string;
  /** Opt-in width, button order and button row; omitted keeps today's dialog. */
  look?: ConfirmDialogLook;
  /** Red `danger` Confirm for an irreversible action. Default `false` (blue `primary`). */
  destructive?: boolean;
  /** Extra content between the message and the buttons, e.g. a reason field. Wrapped in `${testID}-slot`. */
  children?: React.ReactNode;
  /** Called when the user presses Confirm. */
  onConfirm: () => void;
  /** Called by Cancel, the backdrop, and Escape. */
  onCancel: () => void;
  /** In-flight: Confirm shows a spinner and Cancel is disabled. Default `false`. */
  busy?: boolean;
  /** Control focused on open (web). Default `Cancel`; never use `Confirm` for a destructive action. */
  initialFocus?: ConfirmDialogFocus;
  /** Base testID. Default `confirm-dialog`. Confirm is `${testID}-confirm`, Cancel `${testID}-cancel`. */
  testID?: string;
  /** testID of the Confirm button. Default `${testID}-confirm`. */
  confirmTestID?: string;
  /** testID of the Cancel button. Default `${testID}-cancel`. */
  cancelTestID?: string;
}

export const ConfirmDialog = ({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  look,
  children,
  onConfirm,
  onCancel,
  busy = false,
  initialFocus = ConfirmDialogFocus.Cancel,
  testID = LAYOUT_TEST_IDS.confirmDialog,
  confirmTestID = `${testID}-confirm`,
  cancelTestID = `${testID}-cancel`,
}: ConfirmDialogProps): React.ReactElement => {
  const { theme, t } = useUi();

  const resolvedConfirm = confirmLabel ?? t(LAYOUT_I18N.confirm);
  const resolvedCancel = cancelLabel ?? t(LAYOUT_I18N.cancel);
  const focusTestID: Record<ConfirmDialogFocus, string> = {
    [ConfirmDialogFocus.Cancel]: cancelTestID,
    [ConfirmDialogFocus.Confirm]: confirmTestID,
    [ConfirmDialogFocus.None]: testID,
  };

  const buttonLook = look === undefined ? undefined : { paddingX: look.buttonPaddingX, minWidth: look.buttonMinWidth, borderWidthByVariant: look.buttonBorderWidthByVariant };
  const cancelButton = (
      <Button
        accessibilityHint={t(LAYOUT_I18N.cancelHint)}
        accessibilityLabel={resolvedCancel}
        disabled={busy}
        label={resolvedCancel}
        look={buttonLook}
        testID={cancelTestID}
        variant="secondary"
        onPress={onCancel}
      />
  );
  const confirmButton = (
      <Button
        accessibilityHint={t(LAYOUT_I18N.confirmHint)}
        accessibilityLabel={resolvedConfirm}
        label={resolvedConfirm}
        loading={busy}
        look={buttonLook}
        testID={confirmTestID}
        variant={destructive ? 'danger' : 'primary'}
        onPress={onConfirm}
      />
  );
  const footer = look?.confirmFirst === true ? <>{confirmButton}{cancelButton}</> : <>{cancelButton}{confirmButton}</>;
  const modalLook = look === undefined ? undefined : { maxWidth: look.maxWidth, footerInline: look.inlineButtons, footerGap: look.buttonGap, top: look.top, borderWidth: look.borderWidth, headerGap: look.headerGap };

  return (
    <Modal
      footer={footer}
      initialFocusTestID={focusTestID[initialFocus]}
      look={modalLook}
      showClose={false}
      size="sm"
      testID={testID}
      title={title}
      visible={visible}
      onClose={onCancel}
    >
      {message === undefined ? null : (
        <Text style={[styles.message, { color: theme.colors.text }]} testID={`${testID}-message`}>
          {message}
        </Text>
      )}
      {children !== undefined && children !== null ? <View style={message === undefined ? undefined : styles.slot} testID={`${testID}-slot`}>{children}</View> : null}
    </Modal>
  );
};

export default ConfirmDialog;
