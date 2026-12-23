import React, { useCallback } from 'react';

import { useUi } from '@dloizides/ui-feedback';

import { Modal } from '../Modal/Modal';
import type { ModalLook } from '../Modal/ModalLook';
import type { ModalSize } from '../Modal/ModalSize';
import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';
import { FormDialogActions, WebFormBody } from './FormDialogParts';

export interface FormDialogProps {
  visible: boolean;
  title: string;
  children: React.ReactNode;
  submitLabel: string;
  submitHint: string;
  cancelLabel?: string;
  loading?: boolean;
  /** Submit looks disabled, is aria-disabled and never calls onSubmit, by button or Enter. */
  submitDisabled?: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  size?: ModalSize;
  /** Opt-in width and title size, passed to the Modal. */
  look?: ModalLook;
  /** Web: the control focused on open (or the first control inside it); default the first field. */
  initialFocusTestID?: string;
  testID?: string;
}

/** A centred dialog of form fields with Cancel + Submit; ids `${testID}-dialog`, `-save`, `-cancel`. */
export const FormDialog = ({
  visible,
  title,
  children,
  submitLabel,
  submitHint,
  cancelLabel,
  loading = false,
  submitDisabled = false,
  onSubmit,
  onCancel,
  size = 'md',
  look,
  initialFocusTestID,
  testID = LAYOUT_TEST_IDS.formDialog,
}: FormDialogProps): React.ReactElement => {
  const { t } = useUi();
  const submit = useCallback(() => {
    if (!loading && !submitDisabled) onSubmit();
  }, [loading, submitDisabled, onSubmit]);

  const footer = (
    <FormDialogActions
      cancelHint={t(LAYOUT_I18N.cancelHint)}
      cancelLabel={cancelLabel ?? t(LAYOUT_I18N.cancel)}
      loading={loading}
      submitDisabled={submitDisabled}
      submitHint={submitHint}
      submitLabel={submitLabel}
      testID={testID}
      onCancel={onCancel}
      onSubmit={submit}
    />
  );

  return (
    <Modal footer={footer} look={look} size={size} testID={`${testID}-dialog`} title={title} visible={visible} onClose={onCancel}>
      <WebFormBody initialFocusTestID={initialFocusTestID} visible={visible} onSubmit={submit}>
        {children}
      </WebFormBody>
    </Modal>
  );
};

export default FormDialog;
