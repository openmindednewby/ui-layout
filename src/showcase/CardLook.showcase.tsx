import React from 'react';
import { Text } from 'react-native';

import { FilesNotesHistory } from '../FilesNotesHistory/FilesNotesHistory';
import { RunHistoryRow } from '../FilesNotesHistory/RunHistoryRow';
import { SectionCard } from '../SectionCard/SectionCard';

const LOOK = { radius: 'lg', padding: 'snug', titleSize: 'sm' } as const;

/** Showcase story: the files, notes and history block with the opt-in card look, 12 px radius, 14 px padding and a 14 px title. */
export const CardLookShowcase = (): React.ReactElement => (
  <FilesNotesHistory
    files={<SectionCard testID="showcase-card-look-files" title="showcase.cardLook.files"><Text>showcase.cardLook.filesBody</Text></SectionCard>}
    history={<RunHistoryRow meta="showcase.cardLook.historyMeta" testID="showcase-card-look-history" title="showcase.cardLook.history" />}
    look={LOOK}
    notes={<SectionCard testID="showcase-card-look-notes" title="showcase.cardLook.notes"><Text>showcase.cardLook.notesBody</Text></SectionCard>}
    testID="showcase-card-look"
  />
);

const SURFACE_LOOK = { surface: 'elevated' } as const;

/** Showcase story: a card filled with the theme elevated surface colour instead of the default surface. */
export const CardLookSurfaceShowcase = (): React.ReactElement => (
  <SectionCard look={SURFACE_LOOK} testID="showcase-card-look-surface" title="showcase.cardLook.surface"><Text>showcase.cardLook.surfaceBody</Text></SectionCard>
);
