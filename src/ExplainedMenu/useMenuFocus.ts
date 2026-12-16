import { useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

import { Platform } from 'react-native';
import type { View } from 'react-native';

const isWeb = Platform.OS === 'web';

/** Moves focus to the highlighted entry while the menu is mounted, and back to what opened it when it goes. */
export function useMenuFocus(menuRef: RefObject<View | null>, entries: RefObject<ReadonlyArray<View | null>>, highlighted: number): RefObject<View | null> {
  const opener = useRef<View | null>(null);

  useLayoutEffect(() => {
    if (!isWeb) return undefined;
    const before = document.activeElement;
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web ref is an HTMLElement at runtime
    const menu = menuRef.current as unknown as HTMLElement | null;
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web ref is an HTMLElement at runtime
    if (before !== document.body) opener.current = before as unknown as View | null;
    return () => {
      if (menu?.contains(document.activeElement) === true) opener.current?.focus();
    };
  }, [menuRef]);

  useEffect(() => {
    if (isWeb) entries.current[highlighted]?.focus();
  }, [entries, highlighted]);

  return opener;
}
