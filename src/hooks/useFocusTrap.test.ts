import { renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import type { View } from 'react-native';

import { useFocusTrap } from './useFocusTrap';

const MAX_ATTACH_FRAMES = 10;

interface FrameQueue {
  runNext: () => void;
  runAll: () => void;
}

function mockAnimationFrames(): FrameQueue {
  const pending: FrameRequestCallback[] = [];
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    pending.push(callback);
    return pending.length;
  });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined);
  const runNext = (): void => pending.shift()?.(0);
  const runAll = (): void => {
    while (pending.length > 0) runNext();
  };
  return { runNext, runAll };
}

function buildDialog(): HTMLElement {
  const dialog = document.createElement('div');
  const button = document.createElement('button');
  button.setAttribute('data-testid', 'late-dialog-confirm');
  dialog.appendChild(button);
  document.body.appendChild(dialog);
  return dialog;
}

function asViewRef(ref: { current: HTMLElement | null }): RefObject<View | null> {
  return ref as unknown as RefObject<View | null>;
}

interface ClosableTrap {
  close: () => void;
  unmount: () => void;
}

function addButton(id: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.id = id;
  document.body.appendChild(button);
  return button;
}

async function openTrapFromDetachedOpener(): Promise<ClosableTrap> {
  addButton('thumb-a').focus();
  const dialog = buildDialog();
  const hook = renderHook(({ on }) => useFocusTrap(asViewRef({ current: dialog }), on, undefined, 'thumb-a'), { initialProps: { on: true } });
  await Promise.resolve();
  document.getElementById('thumb-a')?.remove();
  addButton('thumb-a');
  dialog.querySelector('button')?.focus();
  return { close: () => hook.rerender({ on: false }), unmount: hook.unmount };
}

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('useFocusTrap', () => {
  it('with a dialog that mounts three frames late, focuses its first control', async () => {
    const frames = mockAnimationFrames();
    const ref: { current: HTMLElement | null } = { current: null };
    renderHook(() => useFocusTrap(asViewRef(ref), true));
    frames.runNext();
    frames.runNext();
    ref.current = buildDialog();

    frames.runNext();

    await Promise.resolve();
    expect(document.activeElement).toBe(ref.current.querySelector('button'));
  });

  it('with a container that never mounts, stops retrying after ten frames', () => {
    const frames = mockAnimationFrames();
    const ref: { current: HTMLElement | null } = { current: null };
    renderHook(() => useFocusTrap(asViewRef(ref), true));

    frames.runAll();

    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(MAX_ATTACH_FRAMES);
  });

  it('with the opener drawn again while open, returns focus to the new element named by returnFocusID', async () => {
    jest.useFakeTimers({ doNotFake: ['queueMicrotask'] });
    const trap = await openTrapFromDetachedOpener();
    trap.close();

    jest.runAllTimers();

    expect(document.activeElement).toBe(document.getElementById('thumb-a'));
  });

  it('with focus moved outside the dialog by the user, leaves it where it is', async () => {
    jest.useFakeTimers({ doNotFake: ['queueMicrotask'] });
    const trap = await openTrapFromDetachedOpener();
    const elsewhere = addButton('elsewhere');
    elsewhere.focus();
    trap.close();

    jest.runAllTimers();

    expect(document.activeElement).toBe(elsewhere);
  });

  it('with the dialog unmounted before the deferred return runs, cancels the pending timer', async () => {
    jest.useFakeTimers({ doNotFake: ['queueMicrotask'] });
    const trap = await openTrapFromDetachedOpener();
    trap.close();

    trap.unmount();

    expect(jest.getTimerCount()).toBe(0);
  });

  it('with an opener still on the page, returns focus to it at once', () => {
    const opener = addButton('opener');
    opener.focus();
    const dialog = buildDialog();
    const hook = renderHook(({ on }) => useFocusTrap(asViewRef({ current: dialog }), on), { initialProps: { on: true } });
    dialog.querySelector('button')?.focus();

    hook.rerender({ on: false });

    expect(document.activeElement).toBe(opener);
  });

  it('with returnFocusID changed while open, keeps focus in the dialog', () => {
    jest.useFakeTimers({ doNotFake: ['queueMicrotask'] });
    addButton('thumb-a');
    addButton('thumb-b');
    const dialog = buildDialog();
    const hook = renderHook(({ id }) => useFocusTrap(asViewRef({ current: dialog }), true, undefined, id), { initialProps: { id: 'thumb-a' } });
    const inside = dialog.querySelector('button');
    inside?.focus();

    hook.rerender({ id: 'thumb-b' });

    jest.runAllTimers();
    expect(document.activeElement).toBe(inside);
  });
});
