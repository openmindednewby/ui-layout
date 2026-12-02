import React from 'react';
import { Text, View } from 'react-native';

import { ConfirmDialog } from '../Modal/ConfirmDialog';

const FIELD_PADDING = 10;
const noop = (): void => undefined;

/** Showcase story: a ConfirmDialog with a field in its `children` slot, between the message and the buttons, with overridden button testIDs. */
export const ConfirmDialogSlotShowcase = (): React.ReactElement => (
  <ConfirmDialog
    cancelTestID="showcase-confirm-slot-keep"
    confirmTestID="showcase-confirm-slot-apply"
    message="showcase.confirmSlot.message"
    testID="showcase-confirm-slot"
    title="showcase.confirmSlot.title"
    visible
    onCancel={noop}
    onConfirm={noop}
  >
    <View style={{ borderWidth: 1, borderRadius: 8, padding: FIELD_PADDING }} testID="showcase-confirm-slot-field">
      <Text>showcase.confirmSlot.field</Text>
    </View>
  </ConfirmDialog>
);
