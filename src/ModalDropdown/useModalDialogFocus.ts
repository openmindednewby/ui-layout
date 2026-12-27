import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

import { Platform } from 'react-native';
import type { View } from 'react-native';

import { useFocusTrap } from '../hooks/useFocusTrap';

const KEEP_MOVED_FOCUS_MS = 600;
const USER_INPUT = ['keydown', 'pointerdown', 'mousedown', 'touchstart'] as const;

interface MovedFocusParts {
  trigger: HTMLElement;
  dialogRef: RefObject<View | null>;
}

function asElement(ref: RefObject<View | null>): HTMLElement | null {
  const node: unknown = ref.current;
  return node instanceof HTMLElement ? node : null;
}

function modalRoot(dialogRef: RefObject<View | null>): HTMLElement | null {
  const dialog = asElement(dialogRef);
  return dialog?.closest<HTMLElement>('[aria-modal="true"]') ?? dialog;
}

function isOutside(target: EventTarget | null, parts: MovedFocusParts): target is HTMLElement {
  if (!(target instanceof HTMLElement) || target === document.body) return false;
  return !parts.trigger.contains(target) && modalRoot(parts.dialogRef)?.contains(target) !== true;
}

/** Sends the web Modal's late trigger refocus to where the consumer moved focus; returns the close-or-stop function. */
export function keepMovedFocus(parts: MovedFocusParts, onClosed: () => boolean): () => void {
  const { trigger } = parts;
  const moved: { to: HTMLElement | null; settle?: ReturnType<typeof setTimeout> } = { to: null };
  const onFocusIn = (event: FocusEvent): void => {
    if (isOutside(event.target, parts)) moved.to = event.target;
  };
  const guardedFocus = (options?: FocusOptions): void => {
    const to = moved.to?.isConnected === true ? moved.to : null;
    if (to === null && !isOutside(document.activeElement, parts)) Reflect.apply(HTMLElement.prototype.focus, trigger, [options]);
    else if (to !== null && document.activeElement !== to) to.focus(options);
  };
  const stop = (): void => {
    clearTimeout(moved.settle);
    document.removeEventListener('focusin', onFocusIn, true);
    USER_INPUT.forEach((name) => document.removeEventListener(name, stop, true));
    if (trigger.focus === guardedFocus) Reflect.deleteProperty(trigger, 'focus');
  };
  const arm = (): void => {
    if (Object.prototype.hasOwnProperty.call(trigger, 'focus')) return;
    Object.defineProperty(trigger, 'focus', { configurable: true, writable: true, value: guardedFocus });
    moved.settle = setTimeout(stop, KEEP_MOVED_FOCUS_MS);
    USER_INPUT.forEach((name) => document.addEventListener(name, stop, true));
  };
  document.addEventListener('focusin', onFocusIn, true);
  return () => (onClosed() ? arm() : stop());
}

/** Traps focus in the open dialog and, after it closes, keeps focus where the consumer moved it. */
export function useModalDialogFocus(
  dialogRef: RefObject<View | null>,
  triggerRef: RefObject<View | null>,
  isDialogOpen: boolean,
): void {
  useFocusTrap(dialogRef, isDialogOpen);
  const stopRef = useRef<() => void>(() => undefined);
  const unmountedRef = useRef(false);
  useLayoutEffect(() => () => {
    unmountedRef.current = true;
    stopRef.current();
  }, []);
  useLayoutEffect(() => {
    if (Platform.OS !== 'web' || !isDialogOpen) return undefined;
    const trigger = asElement(triggerRef);
    if (trigger === null) return undefined;
    stopRef.current();
    const closeOrStop = keepMovedFocus({ trigger, dialogRef }, () => !unmountedRef.current);
    stopRef.current = closeOrStop;
    return closeOrStop;
  }, [dialogRef, isDialogOpen, triggerRef]);
}
