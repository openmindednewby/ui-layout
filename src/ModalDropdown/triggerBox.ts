import { Platform, useWindowDimensions, type ViewStyle } from 'react-native';

import { CONTROL_HEIGHT_PX, TAP_TARGET_PX } from '@dloizides/design-tokens';

import { isWideWebViewport } from '../responsive';

import { MENU_BREAKPOINT } from './resolveDropdownVariant';

const PHONE_PADDING_V = 10;

/** The trigger box height: the shared compact control height on wide web, the touch target elsewhere. */
export function useTriggerBox(): Pick<ViewStyle, 'minHeight' | 'paddingVertical'> {
  const { width } = useWindowDimensions();
  const isWide = isWideWebViewport(width, Platform.OS, MENU_BREAKPOINT);
  return isWide ? { minHeight: CONTROL_HEIGHT_PX, paddingVertical: 0 } : { minHeight: TAP_TARGET_PX, paddingVertical: PHONE_PADDING_V };
}
