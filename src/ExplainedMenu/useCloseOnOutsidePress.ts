import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

import { Platform } from 'react-native';

/** Closes after a press outside the menu has ended, so the button that opened it can close it first and not reopen it. */
export function useCloseOnOutsidePress(menuRef: RefObject<unknown>, onClose: () => void): void {
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (Platform.OS !== 'web') return undefined;
    let startedOutside = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onDown = (event: MouseEvent): void => {
      const menu = menuRef.current;
      startedOutside = event.target instanceof Node && menu instanceof Node && !menu.contains(event.target);
    };
    const onUp = (): void => {
      if (startedOutside) timer = setTimeout(() => close.current(), 0);
      startedOutside = false;
    };
    document.addEventListener('mousedown', onDown, true);
    document.addEventListener('mouseup', onUp, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', onDown, true);
      document.removeEventListener('mouseup', onUp, true);
    };
  }, [menuRef]);
}
