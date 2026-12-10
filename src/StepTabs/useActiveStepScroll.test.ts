import { act, renderHook } from '@testing-library/react';
import type { LayoutChangeEvent, ScrollView } from 'react-native';

import { useActiveStepScroll } from './useActiveStepScroll';

const layoutAt = (x: number): LayoutChangeEvent => ({ nativeEvent: { layout: { x, y: 0, width: 44, height: 44 } } }) as LayoutChangeEvent;

const mountWith = (compact: boolean, activeKey: string): { scrollTo: jest.Mock; hook: ReturnType<typeof renderHook<ReturnType<typeof useActiveStepScroll>, { active: string }>> } => {
  const scrollTo = jest.fn();
  const hook = renderHook(({ active }: { active: string }) => useActiveStepScroll(compact, active), { initialProps: { active: activeKey } });
  hook.result.current.ref.current = { scrollTo } as unknown as ScrollView;
  return { scrollTo, hook };
};

describe('useActiveStepScroll', () => {
  it('when the selected compact step lays out past the edge, scrolls it into view with one chip before it', () => {
    const { scrollTo, hook } = mountWith(true, 'history');

    act(() => { hook.result.current.onStepLayout('history')(layoutAt(300)); });

    expect(scrollTo).toHaveBeenCalledWith({ x: 256, animated: false });
  });

  it('when the strip is not compact, never scrolls', () => {
    const { scrollTo, hook } = mountWith(false, 'history');

    act(() => { hook.result.current.onStepLayout('history')(layoutAt(300)); });

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it('when another compact step is selected later, scrolls to its recorded place', () => {
    const { scrollTo, hook } = mountWith(true, 'overview');
    act(() => { hook.result.current.onStepLayout('address')(layoutAt(220)); });

    hook.rerender({ active: 'address' });

    expect(scrollTo).toHaveBeenLastCalledWith({ x: 176, animated: false });
  });
});
