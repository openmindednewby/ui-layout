import type { PressableProps } from 'react-native';

/** The selected state of a tab for native and web: react-native-web reads aria-selected, not accessibilityState. */
export function tabSelectedProps(selected: boolean): PressableProps & { 'aria-selected': boolean } {
  return { accessibilityState: { selected }, 'aria-selected': selected };
}
