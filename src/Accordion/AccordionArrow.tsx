import React from 'react';

import { Animated, StyleSheet, View } from 'react-native';

import { SvgIcon } from '@dloizides/ui-icons';

import type { FoldArrowLook } from './AccordionItemLook';
import { FoldArrow } from './FoldArrow';

const HEADER_GAP = 8;
const CHEVRON_SIZE = 18;
const CORNER_SIZE = 8;
const CORNER_LINE = 2;
const CORNER_MARGIN = 4;
const TURNS = {
  [FoldArrow.Flip]: ['0deg', '180deg'],
  [FoldArrow.Turn]: ['-45deg', '45deg'],
};

const styles = StyleSheet.create({
  chevron: { marginLeft: HEADER_GAP },
  corner: { borderBottomWidth: CORNER_LINE, borderRightWidth: CORNER_LINE, height: CORNER_SIZE, width: CORNER_SIZE },
  cornerBox: { marginLeft: HEADER_GAP + CORNER_MARGIN, marginRight: CORNER_MARGIN },
});

export interface AccordionArrowProps {
  /** 0 when folded, 1 when open. */
  rotation: Animated.Value;
  look?: FoldArrowLook;
  defaultColor: string;
  testID: string;
}

/** The arrow at the end of a plain accordion header; decorative, the header carries `aria-expanded`. */
export const AccordionArrow = ({ rotation, look, defaultColor, testID }: AccordionArrowProps): React.ReactElement => {
  const kind = look?.kind ?? FoldArrow.Flip;
  const color = look?.color ?? defaultColor;
  const rotate = rotation.interpolate({ inputRange: [0, 1], outputRange: TURNS[kind] });
  return (
    <Animated.View
      accessibilityElementsHidden
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={[kind === FoldArrow.Turn ? styles.cornerBox : styles.chevron, { transform: [{ rotate }] }]}
    >
      {kind === FoldArrow.Turn ? <View style={[styles.corner, { borderColor: color }]} testID={testID} /> : <SvgIcon color={color} name="chevronDown" size={CHEVRON_SIZE} testID={testID} />}
    </Animated.View>
  );
};
