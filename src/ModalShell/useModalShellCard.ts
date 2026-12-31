import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { cornerStyle, MODAL_OVERLAY_COLOR, useUi } from '@dloizides/ui-feedback';

import { useIsWideViewport } from '../hooks/useIsWideViewport';
import { MODAL_SIZE_MAX_WIDTH, type ModalSize } from '../Modal/ModalSize';

const FRAME_PADDING = 16;
const CARD_RADIUS = 12;
const CARD_MAX_HEIGHT = '90%';

const styles = StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center', padding: FRAME_PADDING },
  scrim: { backgroundColor: MODAL_OVERLAY_COLOR, pointerEvents: 'none' },
  card: { borderRadius: CARD_RADIUS, flexBasis: 'auto', flexGrow: 0, flexShrink: 1, maxHeight: CARD_MAX_HEIGHT, width: '100%' },
});

interface ModalShellCard {
  frame: StyleProp<ViewStyle>;
  scrim: StyleProp<ViewStyle>;
  card: StyleProp<ViewStyle>;
}

export function useModalShellCard(size: ModalSize | undefined): ModalShellCard | undefined {
  const { theme } = useUi();
  const isWide = useIsWideViewport();
  if (size === undefined || !isWide) return undefined;
  return {
    frame: styles.frame,
    scrim: [StyleSheet.absoluteFill, styles.scrim],
    card: [styles.card, { maxWidth: MODAL_SIZE_MAX_WIDTH[size] }, cornerStyle(theme, 'card')],
  };
}
