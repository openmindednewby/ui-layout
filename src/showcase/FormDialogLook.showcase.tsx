import React from 'react';
import { Text } from 'react-native';

import { FormDialog } from '../FormDialog/FormDialog';

const noop = (): void => undefined;
const LOOK = { maxWidth: 600, titleSize: 'lg' } as const;

/** Showcase story: a FormDialog with the opt-in look, a 600 px max width and an 18 px title. */
export const FormDialogLookShowcase = (): React.ReactElement => (
  <FormDialog visible look={LOOK} submitHint="showcase.formDialogLook.submitHint" submitLabel="showcase.formDialogLook.submit" testID="showcase-form-look" title="showcase.formDialogLook.title" onCancel={noop} onSubmit={noop}>
    <Text>showcase.formDialogLook.body</Text>
  </FormDialog>
);
