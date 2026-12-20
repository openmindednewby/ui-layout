import React from 'react';

import { Text } from 'react-native';

import { SectionCard } from '../SectionCard/SectionCard';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { StatusRow } from '../StatusRow/StatusRow';

/** Showcase story: divided rows with an amount, a badge at the end, actions at the side and below with an error, and a pressable row. */
export const StatusRowShowcase = (): React.ReactElement => (
  <SectionCard testID="showcase-status-row" title="showcase.statusRow.title">
    <StatusRow divider={false} end="12.00" meta="showcase.statusRow.meta" testID="showcase-status-row-plain" title="showcase.statusRow.plain" />
    <StatusRow end={<StatusBadge label="showcase.statusRow.done" tone={BadgeTone.Success} />} meta="showcase.statusRow.meta" testID="showcase-status-row-badge" title="showcase.statusRow.badge" />
    <StatusRow actions={<Text>showcase.statusRow.action</Text>} end="8.50" meta="showcase.statusRow.meta" testID="showcase-status-row-side" title="showcase.statusRow.side" />
    <StatusRow actionsBelow actions={<Text>showcase.statusRow.action</Text>} end="8.50" error={<Text>showcase.statusRow.error</Text>} testID="showcase-status-row-below" title="showcase.statusRow.below" />
    <StatusRow end="4.20" press={{ onPress: () => undefined, label: 'showcase.statusRow.press', hint: 'showcase.statusRow.hint' }} testID="showcase-status-row-press" title="showcase.statusRow.press" />
  </SectionCard>
);
