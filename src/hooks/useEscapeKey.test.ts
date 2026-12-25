import { useState } from 'react';

import { fireEvent, renderHook } from '@testing-library/react';
import { flushSync } from 'react-dom';

import { useEscapeKey } from './useEscapeKey';

describe('useEscapeKey', () => {
  it('calls onClose when Escape is pressed while enabled', () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeKey(true, onClose));

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('ignores non-Escape keys', () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeKey(true, onClose));

    fireEvent.keyDown(document, { key: 'Enter' });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not listen while disabled', () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeKey(false, onClose));

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('with an expanded control and no menu on screen, calls onClose', () => {
    const onClose = jest.fn();
    const disclosure = document.createElement('button');
    disclosure.setAttribute('aria-expanded', 'true');
    document.body.appendChild(disclosure);
    renderHook(() => useEscapeKey(true, onClose));

    fireEvent.keyDown(disclosure, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
    disclosure.remove();
  });

  it('removes the listener on unmount', () => {
    const onClose = jest.fn();
    const { unmount } = renderHook(() => useEscapeKey(true, onClose));

    unmount();
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).not.toHaveBeenCalled();
  });

  it('with an earlier keydown listener re-rendering the owner during the same Escape, calls onClose', () => {
    const closes: number[] = [];
    const owner = { bump: (): void => undefined };
    const rerender = (): void => { flushSync(() => owner.bump()); };
    document.addEventListener('keydown', rerender, true);
    renderHook(() => {
      const [renders, setRenders] = useState(0);
      owner.bump = () => setRenders((count) => count + 1);
      useEscapeKey(true, () => closes.push(renders));
    });

    fireEvent.keyDown(document.body, { key: 'Escape' });

    document.removeEventListener('keydown', rerender, true);
    expect(closes).toHaveLength(1);
  });
});
