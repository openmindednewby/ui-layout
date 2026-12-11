import React, { useCallback } from 'react';

import { Pressable, StyleSheet, type PressableStateCallbackType, type StyleProp, type ViewStyle } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import { StatusBadge, type StatusBadgeProps } from './StatusBadge';

const PRESSED_OPACITY = 0.7;
const DISABLED_OPACITY = 0.5;

const styles = StyleSheet.create({
  hitBox: {
    minHeight: MIN_TOUCH_TARGET_PX,
    minWidth: MIN_TOUCH_TARGET_PX,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  pressed: { opacity: PRESSED_OPACITY },
  disabled: { opacity: DISABLED_OPACITY },
});

export interface StatusBadgeButtonProps {
  badge: Omit<StatusBadgeProps, 'testID' | 'accessibilityLabel' | 'accessibilityHint'>;
  onPress: () => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
  disabled?: boolean;
}

/** A StatusBadge that opens something when pressed: a 44 px hit box, button role, Enter/Space on web. */
export const StatusBadgeButton = ({ badge, onPress, accessibilityLabel, accessibilityHint, testID, disabled = false }: StatusBadgeButtonProps): React.ReactElement => {
  const style = useCallback(
    ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> => [styles.hitBox, pressed && styles.pressed, disabled && styles.disabled],
    [disabled],
  );
  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      style={style}
      testID={testID}
      onPress={onPress}
    >
      <StatusBadge {...badge} accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} testID={`${testID}-badge`} />
    </Pressable>
  );
};
