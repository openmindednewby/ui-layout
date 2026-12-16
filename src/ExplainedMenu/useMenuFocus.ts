import { useEffect, useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import { Platform } from 'react-native';
import type { View } from 'react-native';

const isWeb = Platform.OS === 'web';

/** Moves focus to the highlighted entry while the menu is mounted, and back to where it was when the menu goes. */
export function useMenuFocus(menuRef: RefObject<unknown>, entries: RefObject<ReadonlyArray<View | null>>, highlighted: number): void {
  useLayoutEffect(() => {
    if (!isWeb) return undefined;
    const before = document.activeElement;
    const menu = menuRef.current;
    return () => {
      const isInside = menu instanceof Node && menu.contains(document.activeElement);
      if (isInside && before instanceof HTMLElement) before.focus();
    };
  }, [menuRef]);

  useEffect(() => {
    if (isWeb) entries.current[highlighted]?.focus();
  }, [entries, highlighted]);
}
