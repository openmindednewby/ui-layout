import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useCopyToClipboard } from '../CopyableId/useCopyToClipboard';
import { copyStatusLabel, type CopyLinkLabels } from './copyStatusLabel';

const styles = StyleSheet.create({ bar: { alignItems: 'flex-end' } });

export interface CopyLinkButtonProps {
  link: string;
  labels: CopyLinkLabels;
  renderButton: (label: string, onPress: () => void) => React.ReactElement;
}

/** A right-aligned button that copies a link and shows copied or failed; renders nothing for an empty link. */
export const CopyLinkButton = ({ link, labels, renderButton }: CopyLinkButtonProps): React.ReactElement | null => {
  const { status, copy } = useCopyToClipboard(link);
  if (link === '') return null;
  return <View style={styles.bar}>{renderButton(copyStatusLabel(status, labels), copy)}</View>;
};
