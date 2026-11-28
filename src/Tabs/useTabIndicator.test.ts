import { act, renderHook } from '@testing-library/react';
import type { LayoutChangeEvent } from 'react-native';

import { useTabIndicator } from './useTabIndicator';

const layoutOf = (x: number, width: number): LayoutChangeEvent => ({ nativeEvent: { layout: { height: 44, width, x, y: 0 } } }) as LayoutChangeEvent;

describe('useTabIndicator', () => {
  it('on web, when the active tab changes, returns the new tab box in the same render', () => {
    const { result, rerender } = renderHook(({ index }) => useTabIndicator(index, false), { initialProps: { index: 0 } });
    act(() => {
      result.current.onTabLayout(0)(layoutOf(0, 80));
      result.current.onTabLayout(1)(layoutOf(80, 120));
    });

    rerender({ index: 1 });

    expect({ left: result.current.left, width: result.current.width }).toEqual({ left: 80, width: 120 });
  });
});
