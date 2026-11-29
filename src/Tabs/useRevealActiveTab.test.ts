import { renderHook } from '@testing-library/react';

import { useRevealActiveTab, type RevealActiveTabInput } from './useRevealActiveTab';

const at = (x: number, reduced = false): RevealActiveTabInput => ({ box: { x, width: 100 }, viewportWidth: 360, offset: 0, reduced });

const mount = (reduced: boolean): jest.Mock => {
  const scrollTo = jest.fn();
  const hook = renderHook((input: RevealActiveTabInput) => useRevealActiveTab(input), { initialProps: at(0, reduced) });
  Object.assign(hook.result.current, { current: { scrollTo } });
  hook.rerender(at(400, reduced));
  return scrollTo;
};

describe('useRevealActiveTab', () => {
  it('when the active tab moves past the end edge, scrolls the strip to reveal it', () => {
    const scrollTo = mount(false);

    const calls = scrollTo.mock.calls;

    expect(calls).toEqual([[{ x: 164, animated: true }]]);
  });

  it('with reduced motion, jumps without animating', () => {
    const scrollTo = mount(true);

    const calls = scrollTo.mock.calls;

    expect(calls).toEqual([[{ x: 164, animated: false }]]);
  });
});
