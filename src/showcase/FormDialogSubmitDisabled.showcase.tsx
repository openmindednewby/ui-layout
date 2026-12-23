import React from 'react';
import { Text } from 'react-native';

import { FormDialog } from '../FormDialog/FormDialog';

const noop = (): void => undefined;
/** Showcase story: a FormDialog whose submit is disabled until the form can be sent. */
export const FormDialogSubmitDisabledShowcase = (): React.ReactElement => (
  <FormDialog visible submitDisabled submitHint="showcase.formDialogSubmitDisabled.submitHint" submitLabel="showcase.formDialogSubmitDisabled.submit" testID="showcase-form-submit-disabled" title="showcase.formDialogSubmitDisabled.title" onCancel={noop} onSubmit={noop}>
    <Text>showcase.formDialogSubmitDisabled.body</Text>
  </FormDialog>
);
