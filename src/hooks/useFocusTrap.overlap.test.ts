import { renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import type { View } from 'react-native';

import { useFocusTrap } from './useFocusTrap';

interface ModalHost {
  panel: HTMLElement;
  named: HTMLButtonElement;
  backdrop: HTMLElement;
}

function buildModalHost(name: string): ModalHost {
  const host = document.createElement('div');
  const panel = document.createElement('div');
  const first = document.createElement('button');
  const named = document.createElement('button');
  named.setAttribute('data-testid', `${name}-confirm`);
  panel.append(first, named);
  const backdrop = document.createElement('div');
  backdrop.tabIndex = -1;
  host.append(panel, backdrop);
  document.body.appendChild(host);
  return { panel, named, backdrop };
}

function asViewRef(node: HTMLElement): RefObject<View | null> {
  return { current: node } as unknown as RefObject<View | null>;
}

interface OpenTrap {
  close: () => void;
}

async function openTrap(modal: ModalHost, name: string): Promise<OpenTrap> {
  const ref = asViewRef(modal.panel);
  const hook = renderHook(({ on }) => useFocusTrap(ref, on, `${name}-confirm`), { initialProps: { on: true } });
  await Promise.resolve();
  return { close: () => hook.rerender({ on: false }) };
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('useFocusTrap with two modals', () => {
  it('with the first modal closing after the second opened and pulled focus back, focuses the second modal named control', async () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    const first = buildModalHost('first');
    const firstTrap = await openTrap(first, 'first');
    const second = buildModalHost('second');
    await openTrap(second, 'second');
    first.named.focus();

    firstTrap.close();

    expect(document.activeElement).toBe(second.named);
  });

  it('with focus landing on the open modal backdrop, moves it to the named control', async () => {
    const modal = buildModalHost('only');
    await openTrap(modal, 'only');

    modal.backdrop.focus();

    expect(document.activeElement).toBe(modal.named);
  });

  it('with the top modal closing over an open one, returns focus to its opener inside the lower modal', async () => {
    const lower = buildModalHost('lower');
    await openTrap(lower, 'lower');
    const innerOpener = lower.panel.querySelector('button');
    innerOpener?.focus();
    const upper = buildModalHost('upper');
    const upperTrap = await openTrap(upper, 'upper');

    upperTrap.close();

    expect(document.activeElement).toBe(innerOpener);
  });
});
