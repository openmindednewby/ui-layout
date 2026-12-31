import React from 'react';
import { Text } from 'react-native';

import { ModalShell } from '../ModalShell/ModalShell';

const noop = (): void => undefined;

/** Showcase story: a ModalShell with `size="lg"`, a centred card on a wide window and the full sheet on a phone. */
export const ModalShellSizeShowcase = (): React.ReactElement => (
  <ModalShell visible size="lg" title="showcase.modalShellSize.title" onCancel={noop}>
    <Text>showcase.modalShellSize.body</Text>
  </ModalShell>
);
