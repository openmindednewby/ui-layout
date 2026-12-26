import type React from 'react';

/** Exit length of {@link mockEnterExitModule}: the layer stays mounted this long after `visible` turns false. */
export const MOCK_EXIT_MS = 300;

/** A `@dloizides/ui-motion` module whose `useEnterExit` keeps the layer mounted for {@link MOCK_EXIT_MS} after close. */
export function mockEnterExitModule(): object {
  const { useEffect, useState } = jest.requireActual<typeof React>('react');
  return {
    ...jest.requireActual<object>('@dloizides/ui-motion'),
    useEnterExit: ({ visible }: { visible: boolean }) => {
      const [mounted, setMounted] = useState(visible);
      useEffect(() => {
        if (visible) {
          setMounted(true);
          return undefined;
        }
        const timer = setTimeout(() => setMounted(false), MOCK_EXIT_MS);
        return () => clearTimeout(timer);
      }, [visible]);
      return { mounted, style: { opacity: visible ? 1 : 0 } };
    },
  };
}
