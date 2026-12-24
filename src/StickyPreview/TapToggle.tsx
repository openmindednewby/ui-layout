import React from 'react';

import { type LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';
import { ToggleLook } from './TapToggleStyle';

const TOGGLE_PADDING = 12;
const TOGGLE_MAX_SHARE = '50%';
const CHEVRON_PX = 10;
const CHEVRON_STROKE = 2;
const CHEVRON_NUDGE_PX = 3;
const OPEN_TURN = '45deg';
const CLOSE_TURN = '-135deg';

const styles = StyleSheet.create({
  floating: { position: 'absolute', top: 0, right: 0, maxWidth: TOGGLE_MAX_SHARE, minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, justifyContent: 'center', alignItems: 'center', paddingHorizontal: TOGGLE_PADDING },
  icon: { position: 'absolute', top: 0, right: 0, width: MIN_TARGET_PX, height: MIN_TARGET_PX, justifyContent: 'center', alignItems: 'center' },
  row: { minHeight: MIN_TARGET_PX, alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: TOGGLE_PADDING },
  chevron: { width: CHEVRON_PX, height: CHEVRON_PX, borderRightWidth: CHEVRON_STROKE, borderBottomWidth: CHEVRON_STROKE },
});

export interface TapToggleProps {
  look: ToggleLook;
  text: string;
  label: string;
  hint: string;
  opens: boolean;
  testID: string;
  onPress: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
}

function lookStyle(look: ToggleLook): object {
  if (look === ToggleLook.Icon) return styles.icon;
  return look === ToggleLook.Row ? styles.row : styles.floating;
}

/** The open/close control of a TapToOpenPreview: a chevron, a floating label or a label row. */
export const TapToggle = ({ look, text, label, hint, opens, testID, onPress, onLayout }: TapToggleProps): React.ReactElement => {
  const { theme } = useUi();
  const color = theme.colors.text;
  const turn = opens ? OPEN_TURN : CLOSE_TURN;
  const nudge = opens ? -CHEVRON_NUDGE_PX : CHEVRON_NUDGE_PX;
  return (
    <Pressable accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="button" style={lookStyle(look)} testID={testID} onLayout={onLayout} onPress={onPress}>
      {look === ToggleLook.Icon
        ? <View style={[styles.chevron, { borderColor: color, transform: [{ translateY: nudge }, { rotate: turn }] }]} testID={`${testID}-icon`} />
        : <Text style={{ color }}>{text}</Text>}
    </Pressable>
  );
};
