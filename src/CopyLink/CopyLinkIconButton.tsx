import React, { useCallback } from 'react';

import { Pressable, StyleSheet } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { SvgIcon } from '@dloizides/ui-icons';

import { CopyStatus } from '../CopyableId/CopyStatus';
import { useCopyToClipboard } from '../CopyableId/useCopyToClipboard';
import { MIN_TARGET_PX } from '../constants';
import { copyStatusLabel, type CopyLinkLabels, type CopyLinkNotifier } from './copyStatusLabel';

const ICON_SIZE = 18;
const TARGET_RADIUS = 8;

const styles = StyleSheet.create({
  target: { width: MIN_TARGET_PX, height: MIN_TARGET_PX, alignItems: 'center', justifyContent: 'center', borderRadius: TARGET_RADIUS },
});

export interface CopyLinkIconButtonProps {
  link: string;
  labels: CopyLinkLabels;
  hint: string;
  testID?: string;
  writer?: (text: string) => void | Promise<void>;
  notify?: CopyLinkNotifier;
}

/** An icon-only 44 px button that copies a link; the icon turns to a check and the label announces copied or failed; an optional writer replaces the clipboard write; an optional notifier shows the copied or failed label. Nothing for an empty link. */
export const CopyLinkIconButton = ({ link, labels, hint, testID, writer, notify }: CopyLinkIconButtonProps): React.ReactElement | null => {
  const { theme } = useUi();
  const onResult = useCallback((ok: boolean): void => {
    if (notify === undefined) return;
    if (ok) notify.success(labels.copied);
    else notify.error(labels.failed);
  }, [notify, labels.copied, labels.failed]);
  const { status, copy } = useCopyToClipboard(link, writer, onResult);
  if (link === '') return null;
  const copied = status === CopyStatus.Copied;
  return (
    <Pressable accessibilityHint={hint} accessibilityLabel={copyStatusLabel(status, labels)} accessibilityLiveRegion="polite" accessibilityRole="button" style={styles.target} testID={testID} onPress={copy}>
      <SvgIcon color={copied ? theme.colors.text : theme.colors.textSecondary} name={copied ? 'check' : 'link'} size={ICON_SIZE} testID={testID === undefined ? undefined : `${testID}-icon`} />
    </Pressable>
  );
};
