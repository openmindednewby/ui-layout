import React from 'react';

import { RunHistoryRow } from '../FilesNotesHistory/RunHistoryRow';

const LOOK = { radius: 'lg', padding: 'snug', titleSize: 'sm' } as const;

/** Showcase story: the run history card with the opt-in inset row (8 px above and below inside the card padding). */
export const RunHistoryInsetShowcase = (): React.ReactElement => (
  <RunHistoryRow inset look={LOOK} meta="showcase.runHistoryInset.meta" testID="showcase-run-history-inset" title="showcase.runHistoryInset.title" />
);
