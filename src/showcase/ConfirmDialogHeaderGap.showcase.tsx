import React from 'react';

import { KeyValueRows } from '../LabelValueLine/KeyValueRows';
import { ConfirmDialog } from '../Modal/ConfirmDialog';

const noop = (): void => undefined;
const ROWS = [
  { key: 'pair', label: 'showcase.confirmLook.pair', value: 'BTC/EUR' },
  { key: 'amount', label: 'showcase.confirmLook.amount', value: '0.25' },
];
const LOOK = { maxWidth: 400, confirmFirst: true, inlineButtons: true, buttonGap: 8, top: 120, borderWidth: 1, buttonPaddingX: 20, buttonMinWidth: 0, headerGap: 8, buttonBorderWidthByVariant: { primary: 1, secondary: 0 } };

/** Showcase story: ConfirmDialog with an 8 px header gap and a 1 px border on the primary button only. */
export const ConfirmDialogHeaderGapShowcase = (): React.ReactElement => (
  <ConfirmDialog look={LOOK} testID="showcase-confirm-header-gap" title="showcase.confirmLook.title" visible onCancel={noop} onConfirm={noop}>
    <KeyValueRows lineHeight={18.85} rowGap={4} rows={ROWS} testID="showcase-confirm-header-gap-rows" valueAlign="right" />
  </ConfirmDialog>
);
