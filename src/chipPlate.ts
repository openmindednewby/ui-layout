import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

const RADIUS = 6;
const PADDING_X = 8;
const PADDING_Y = 3;
const FONT_SIZE = 12;
const LINE_HEIGHT = 17;

const styles = StyleSheet.create({
  box: { borderRadius: RADIUS, borderWidth: 0, paddingHorizontal: PADDING_X, paddingVertical: PADDING_Y },
  text: { fontSize: FONT_SIZE, lineHeight: LINE_HEIGHT },
});

/** The filled plate look of a chip: a 6 px corner, no edge, 12 px text, on the caller's `ground` colour. */
export interface ChipPlate {
  ground: string;
}

/** The plate's box style on its ground. */
export function plateBox({ ground }: ChipPlate): ViewStyle[] {
  return [styles.box, { backgroundColor: ground }];
}

export const plateText: TextStyle = styles.text;
