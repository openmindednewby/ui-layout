import { renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import type { View } from 'react-native';

import { useFocusTrap } from './useFocusTrap';

interface ScrollerModal {
  opener: HTMLButtonElement;
  scroller: HTMLElement;
  named: HTMLButtonElement;
  other: HTMLButtonElement;
}

function buildScrollerModal(): ScrollerModal {
  const opener = document.createElement('button');
  const host = document.createElement('div');
  const panel = document.createElement('div');
  const scroller = document.createElement('div');
  scroller.tabIndex = -1;
  scroller.append(document.createElement('span'));
  const footer = document.createElement('div');
  const named = document.createElement('button');
  named.setAttribute('data-testid', 'partial-confirm');
  const other = document.createElement('button');
  footer.append(other, named);
  panel.append(scroller, footer);
  host.append(panel);
  document.body.append(opener, host);
  return { opener, scroller, named, other };
}

async function openTrap(modal: ScrollerModal): Promise<void> {
  const panel = modal.scroller.parentElement;
  const ref = { current: panel } as unknown as RefObject<View | null>;
  renderHook(() => useFocusTrap(ref, true, 'partial-confirm'));
  await Promise.resolve();
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('useFocusTrap with a non-control focused inside the panel', () => {
  it('with focus pulled from outside onto the body scroller, moves it to the named control', async () => {
    const modal = buildScrollerModal();
    await openTrap(modal);
    modal.opener.focus();

    modal.scroller.focus();

    await Promise.resolve();
    expect(document.activeElement).toBe(modal.named);
  });

  it('with focus moved from a control inside the panel onto the scroller, keeps it on the scroller', async () => {
    const modal = buildScrollerModal();
    await openTrap(modal);
    modal.other.focus();

    modal.scroller.focus();

    await Promise.resolve();
    expect(document.activeElement).toBe(modal.scroller);
  });

  it('with focus pulled from outside onto another control, keeps it on that control', async () => {
    const modal = buildScrollerModal();
    await openTrap(modal);
    modal.opener.focus();

    modal.other.focus();

    await Promise.resolve();
    expect(document.activeElement).toBe(modal.other);
  });
});
