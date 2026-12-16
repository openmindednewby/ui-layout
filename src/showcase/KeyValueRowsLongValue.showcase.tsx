import React from 'react';

import { KeyValueRows } from '../LabelValueLine/KeyValueRows';

const LONG_VALUE_LENGTH = 42;
const ROWS = [
  { key: 'short', label: 'showcase.longValue.short', value: '250.00' },
  { key: 'long', label: 'showcase.longValue.long', value: '0123456789'.repeat(LONG_VALUE_LENGTH).slice(0, LONG_VALUE_LENGTH) },
];

/** Showcase story: a value with no break points wraps inside its row; the short value keeps one line. */
export const KeyValueRowsLongValueShowcase = (): React.ReactElement => <KeyValueRows rows={ROWS} testID="showcase-key-value-long" />;
