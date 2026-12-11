import { useCallback, type MutableRefObject } from 'react';

import { Platform, type View } from 'react-native';

const MODAL_HOST_SELECTOR = '[aria-modal="true"]';

/** On web the panel has no role: its ref names the one dialog react-native-web's Modal renders around it. */
export const useWebDialogName = (dialogRef: MutableRefObject<View | null>, name: string): ((node: View | null) => void) =>
  useCallback(
    (node: View | null) => {
      dialogRef.current = node;
      if (Platform.OS !== 'web' || node === null) return;
      const host = (node as unknown as HTMLElement).parentElement?.closest(MODAL_HOST_SELECTOR) ?? null;
      host?.setAttribute('aria-label', name);
    },
    [dialogRef, name],
  );

export const PANEL_ROLE = Platform.OS === 'web' ? undefined : 'dialog';
