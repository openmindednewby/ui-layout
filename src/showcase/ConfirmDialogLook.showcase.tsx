import React from 'react';

import { KeyValueRows } from '../LabelValueLine/KeyValueRows';
import { ConfirmDialog } from '../Modal/ConfirmDialog';

const noop = (): void => undefined;
const ROWS = [
  { key: 'pair', label: 'showcase.confirmLook.pair', value: 'BTC/EUR' },
  { key: 'amount', label: 'showcase.confirmLook.amount', value: '0.25' },
];

/** Showcase story: ConfirmDialog with an opt-in look (400 px, Confirm first, inline 8 px row, no message) around right-aligned KeyValueRows with a 4 px row gap. */
export const ConfirmDialogLookShowcase = (): React.ReactElement => (
  <ConfirmDialog
    look={{ maxWidth: 400, confirmFirst: true, inlineButtons: true, buttonGap: 8 }}
    testID="showcase-confirm-look"
    title="showcase.confirmLook.title"
    visible
    onCancel={noop}
    onConfirm={noop}
  >
    <KeyValueRows rowGap={4} rows={ROWS} testID="showcase-confirm-look-rows" valueAlign="right" />
  </ConfirmDialog>
);
