import React from 'react';

import { act, render, screen } from '@testing-library/react';

import { Modal } from './Modal';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

const EXIT_ANIMATION_MS = 2000;
const MOCK_EXIT_MS = 300;

jest.mock('@dloizides/ui-motion', () => {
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
});

interface HarnessProps {
  visible: boolean;
  showOpener?: boolean;
  returnFocusID?: string;
}

const Harness = ({ visible, showOpener = true, returnFocusID }: HarnessProps): React.ReactElement => (
  <>
    {showOpener ? <button data-testid="opener" type="button" /> : null}
    <button id="thumb-1" type="button" />
    <Modal returnFocusID={returnFocusID} title="Large picture" visible={visible} onClose={jest.fn()}>
      <input data-testid="inside" />
    </Modal>
  </>
);

async function finishExit(): Promise<void> {
  await act(async () => {
    jest.advanceTimersByTime(EXIT_ANIMATION_MS);
  });
  await act(async () => {
    jest.runOnlyPendingTimers();
  });
}

async function openFromOpener(rerender: (ui: React.ReactElement) => void, props: Omit<HarnessProps, 'visible'>): Promise<void> {
  screen.getByTestId('opener').focus();
  rerender(<Harness {...props} visible />);
  await act(async () => Promise.resolve());
}

describe('Modal focus return through the exit animation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('with the layer still mounted after visible turns false, returns focus to the opener after unmount', async () => {
    const { rerender } = render(<Harness visible={false} />);
    await openFromOpener(rerender, {});
    rerender(<Harness visible={false} />);
    const stillMounted = screen.queryByTestId('modal') !== null;

    await finishExit();

    expect(stillMounted).toBe(true);
    expect(screen.queryByTestId('modal')).toBeNull();
    expect(document.activeElement).toBe(screen.getByTestId('opener'));
  });

  it('with the opener detached during the exit animation, focuses the returnFocusID element after unmount', async () => {
    const { rerender } = render(<Harness returnFocusID="thumb-1" visible={false} />);
    await openFromOpener(rerender, { returnFocusID: 'thumb-1' });
    rerender(<Harness returnFocusID="thumb-1" showOpener={false} visible={false} />);
    const stillMounted = screen.queryByTestId('modal') !== null;

    await finishExit();

    expect(stillMounted).toBe(true);
    expect(screen.queryByTestId('modal')).toBeNull();
    expect(document.activeElement).toBe(document.getElementById('thumb-1'));
  });
});
