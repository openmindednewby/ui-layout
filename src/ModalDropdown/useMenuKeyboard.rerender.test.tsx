import { act, renderHook } from '@testing-library/react';

import { useMenuKeyboard } from './useMenuKeyboard';
import type { MenuKeyboardParams } from './useMenuKeyboard';

const containerRef = { current: null };

const paramsWith = (onClose: () => void): MenuKeyboardParams => ({
  containerRef,
  enabled: true,
  itemCount: 2,
  onHighlightChange: jest.fn(),
  onSelectHighlighted: jest.fn(),
  onClose,
});

describe('useMenuKeyboard', () => {
  it('with an earlier Escape listener re-rendering the open menu mid-dispatch, still closes the menu', () => {
    const onClose = jest.fn();
    let rerenderMenu: () => void = () => undefined;
    const rerenderFirst = (): void => { rerenderMenu(); };
    document.addEventListener('keydown', rerenderFirst, true);
    const { rerender } = renderHook((props: MenuKeyboardParams) => { useMenuKeyboard(props); }, { initialProps: paramsWith(onClose) });
    rerenderMenu = () => { act(() => { rerender(paramsWith(onClose)); }); };

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

    document.removeEventListener('keydown', rerenderFirst, true);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('with the open menu re-rendered, keeps one document keydown listener', () => {
    const addSpy = jest.spyOn(document, 'addEventListener');
    const { rerender } = renderHook((props: MenuKeyboardParams) => { useMenuKeyboard(props); }, { initialProps: paramsWith(jest.fn()) });

    rerender(paramsWith(jest.fn()));

    expect(addSpy.mock.calls.filter(([type]) => type === 'keydown')).toHaveLength(1);
    addSpy.mockRestore();
  });
});
