import React from 'react';
import { Text } from 'react-native';

import { SummaryDisclosure } from '../SummaryDisclosure/SummaryDisclosure';

/** Showcase story: the compact fold, one line of summary with the Open toggle on the same row. */
export const SummaryDisclosureCompactShowcase = (): React.ReactElement => (
  <SummaryDisclosure
    compact
    showAllLabel="showcase.summaryCompact.open"
    showFewerLabel="showcase.summaryCompact.close"
    summary={<Text numberOfLines={1}>showcase.summaryCompact.line</Text>}
    testID="showcase-summary-compact"
    toggleHint="showcase.summaryCompact.hint"
  >
    <Text>showcase.summaryCompact.body</Text>
  </SummaryDisclosure>
);
