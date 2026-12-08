import { act, renderHook } from '@testing-library/react';

import { useItemTops } from './useItemTops';

describe('useItemTops', () => {
  it('with the group and the item laid out, returns the group top plus the item top', () => {
    const { result } = renderHook(() => useItemTops());

    act(() => {
      result.current.onGroupLayout('g1', 300);
      result.current.onItemLayout('row-a', 'g1', 40);
    });

    expect(result.current.topOf('row-a')).toBe(340);
  });

  it('with the item laid out but not its group, returns null', () => {
    const { result } = renderHook(() => useItemTops());

    act(() => result.current.onItemLayout('row-a', 'g1', 40));

    expect(result.current.topOf('row-a')).toBeNull();
  });

  it('with an unknown key, returns null', () => {
    const { result } = renderHook(() => useItemTops());

    const top = result.current.topOf('missing');

    expect(top).toBeNull();
  });
});
