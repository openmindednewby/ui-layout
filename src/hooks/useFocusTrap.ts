import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

import { Platform } from 'react-native';
import type { View } from 'react-native';

import { popOpenTrap, pushOpenTrap } from './focusTrapStack';
import type { OpenTrapEntry } from './focusTrapStack';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

type ReturnTimer = ReturnType<typeof setTimeout> | undefined;

interface FocusReturn {
  trapNode: HTMLElement | null;
  saved: HTMLElement | null;
  returnFocusID: string | undefined;
  unmounted: boolean;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
}

function savePreviousFocus(): HTMLElement | null {
  return document.activeElement instanceof HTMLElement ? document.activeElement : null;
}

const MAX_ATTACH_FRAMES = 10;

function findNamed(domNode: HTMLElement, initialFocusTestID: string | undefined): HTMLElement | null {
  if (initialFocusTestID === undefined) return null;
  const selector = `[data-testid="${initialFocusTestID}"]`;
  return domNode.matches(selector) ? domNode : domNode.querySelector<HTMLElement>(selector);
}

function focusInitial(domNode: HTMLElement, initialFocusTestID: string | undefined): void {
  const named = findNamed(domNode, initialFocusTestID);
  if (named) {
    named.focus();
    return;
  }
  if (domNode.contains(document.activeElement)) return;
  getFocusableElements(domNode)[0]?.focus();
}

function handleKeyDown(domNode: HTMLElement, event: KeyboardEvent): void {
  if (event.key !== 'Tab') return;

  const focusable = getFocusableElements(domNode);
  if (focusable.length === 0) {
    event.preventDefault();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!first || !last) {
    event.preventDefault();
    return;
  }
  const active = document.activeElement;

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

function isFocusLost(trapNode: HTMLElement | null): boolean {
  const active = document.activeElement;
  if (active === null || active === document.body || !active.isConnected) return true;
  return trapNode !== null && trapNode.contains(active);
}

function focusById(id: string): void {
  document.getElementById(id)?.focus();
}

function restoreFocus(target: FocusReturn): ReturnTimer {
  const { trapNode, saved, returnFocusID, unmounted } = target;
  if (!isFocusLost(trapNode)) return undefined;
  if (saved?.isConnected === true) {
    saved.focus();
    return undefined;
  }
  if (returnFocusID === undefined || returnFocusID === '') return undefined;
  if (unmounted) {
    focusById(returnFocusID);
    return undefined;
  }
  return setTimeout(() => {
    if (isFocusLost(trapNode)) focusById(returnFocusID);
  }, 0);
}

interface TrapLife {
  timer: ReturnTimer;
  unmounted: boolean;
  returnFocusID: string | undefined;
}

function useTrapLife(returnFocusID: string | undefined): RefObject<TrapLife> {
  const life = useRef<TrapLife>({ timer: undefined, unmounted: false, returnFocusID });
  useEffect(() => {
    life.current.returnFocusID = returnFocusID;
  }, [returnFocusID]);
  useEffect(() => {
    const box = life.current;
    box.unmounted = false;
    return () => {
      box.unmounted = true;
      clearTimeout(box.timer);
    };
  }, []);
  return life;
}

/** Traps web focus in the container, focuses `initialFocusTestID` on open and returns focus to the opener on close. */
export function useFocusTrap(
  containerRef: RefObject<View | null>,
  enabled: boolean,
  initialFocusTestID?: string,
  returnFocusID?: string,
): void {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const life = useTrapLife(returnFocusID);

  useEffect(() => {
    if (Platform.OS !== 'web' || !enabled) return;
    const box = life.current;
    clearTimeout(box.timer);

    let domNode: HTMLElement | null = null;
    let entry: OpenTrapEntry | undefined;
    let frame = 0;
    let attempts = 0;
    const listener = (e: KeyboardEvent): void => {
      if (domNode) handleKeyDown(domNode, e);
    };

    const attach = (): void => {
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- RN web ref is an HTMLElement at runtime
      const node = containerRef.current as unknown as HTMLElement | null;
      if (!node) {
        attempts += 1;
        if (attempts <= MAX_ATTACH_FRAMES) frame = requestAnimationFrame(attach);
        return;
      }
      domNode = node;
      const previous = savePreviousFocus();
      previousFocusRef.current = previous !== null && node.contains(previous) ? null : previous;
      entry = { node, focusInitial: () => focusInitial(node, initialFocusTestID) };
      pushOpenTrap(entry);
      queueMicrotask(() => focusInitial(node, initialFocusTestID));
      node.addEventListener('keydown', listener);
    };
    attach();

    return () => {
      cancelAnimationFrame(frame);
      domNode?.removeEventListener('keydown', listener);
      const saved = previousFocusRef.current;
      previousFocusRef.current = null;
      if (entry !== undefined && popOpenTrap(entry)) return;
      box.timer = restoreFocus({ trapNode: domNode, saved, returnFocusID: box.returnFocusID, unmounted: box.unmounted });
    };
  }, [containerRef, enabled, initialFocusTestID, life]);
}
