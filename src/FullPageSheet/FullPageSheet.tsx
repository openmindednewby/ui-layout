import React, { useRef } from 'react';

import { Platform, Modal as RNModal, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import { PANEL_ROLE, useWebDialogName } from '../Modal/useWebDialogName';
import { FullPageSheetPanel } from './FullPageSheetPanel';
import type { FullPageSheetPanelProps } from './FullPageSheetPanel';

const styles = StyleSheet.create({ root: { flex: 1 } });

export interface FullPageSheetProps extends FullPageSheetPanelProps {
  visible: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

/** One item drawn large over the whole screen; Close is focused on open, Escape and back close it. */
export const FullPageSheet = ({
  visible,
  accessibilityLabel,
  accessibilityHint,
  testID = LAYOUT_TEST_IDS.fullPageSheet,
  ...panel
}: FullPageSheetProps): React.ReactElement => {
  const { t } = useUi();
  const dialogRef = useRef<View>(null);
  const dialogName = accessibilityLabel ?? t(LAYOUT_I18N.dialog);
  const namedDialogRef = useWebDialogName(dialogRef, dialogName);

  useFocusTrap(dialogRef, visible, `${testID}-close`);
  useEscapeKey(visible, panel.onClose);
  useScrollLock(visible);

  const hardwareBackClose = Platform.OS === 'web' ? undefined : panel.onClose;

  return (
    <RNModal transparent visible={visible} onRequestClose={hardwareBackClose}>
      <View
        ref={namedDialogRef}
        accessibilityViewIsModal
        accessibilityHint={accessibilityHint}
        aria-label={PANEL_ROLE === undefined ? undefined : dialogName}
        aria-modal={PANEL_ROLE === undefined ? undefined : true}
        role={PANEL_ROLE}
        style={styles.root}
        testID={`${testID}-dialog`}
      >
        {visible ? <FullPageSheetPanel testID={testID} {...panel} /> : null}
      </View>
    </RNModal>
  );
};
