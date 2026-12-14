import React from 'react';

import { KeyValueRows } from '../LabelValueLine/KeyValueRows';
import { ConfirmDialog } from '../Modal/ConfirmDialog';

const noop = (): void => undefined;
const ROWS = [
  { key: 'pair', label: 'showcase.confirmLook.pair', value: 'BTC/EUR' },
  { key: 'amount', label: 'showcase.confirmLook.amount', value: '0.25' },
];
const LOOK = { maxWidth: 400, confirmFirst: true, inlineButtons: true, buttonGap: 8, top: 120, borderWidth: 1, buttonPaddingX: 20, buttonMinWidth: 0 };

/** Showcase story: ConfirmDialog anchored 120 px from the top with a 1 px border, label-wide buttons (20 px padding, no min width) and 18.85 px fact rows. */
export const ConfirmDialogAnchorShowcase = (): React.ReactElement => (
  <ConfirmDialog look={LOOK} testID="showcase-confirm-anchor" title="showcase.confirmLook.title" visible onCancel={noop} onConfirm={noop}>
    <KeyValueRows lineHeight={18.85} rowGap={4} rows={ROWS} testID="showcase-confirm-anchor-rows" valueAlign="right" />
  </ConfirmDialog>
);
