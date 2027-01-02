import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';

const RADIUS = 6;

const styles = StyleSheet.create({
  box: { borderRadius: RADIUS, borderWidth: 0, paddingHorizontal: CHIP_SIZE.paddingHorizontal, paddingVertical: chipPaddingVertical(false) },
  text: { fontSize: CHIP_SIZE.fontSize, lineHeight: CHIP_SIZE.lineHeight },
});

/** The filled plate look of a chip: the 23 px `CHIP_SIZE` box with a 6 px corner, no edge, 12 px text, on the caller's `ground` colour. */
export interface ChipPlate {
  ground: string;
}

/** The plate's box style on its ground. */
export function plateBox({ ground }: ChipPlate): ViewStyle[] {
  return [styles.box, { backgroundColor: ground }];
}

export const plateText: TextStyle = styles.text;
