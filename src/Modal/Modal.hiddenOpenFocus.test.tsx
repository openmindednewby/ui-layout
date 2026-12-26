import { act, render, screen } from '@testing-library/react';

import { hideDialogsAtOpen } from '../__testing__/hiddenAtOpen';

import { Modal } from './Modal';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

const SETTLE_MS = 1000;
const OPENING_FRAME_MS = 20;

describe('Modal initialFocusTestID', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('with the dialog hidden on the opening frame, focuses that element once shown, not the close button', async () => {
    const display = hideDialogsAtOpen();
    render(
      <Modal visible initialFocusTestID="attendee-email" title="Add attendee" onClose={jest.fn()}>
        <input data-testid="attendee-name" />
        <input data-testid="attendee-email" />
      </Modal>,
    );
    await act(async () => {
      jest.advanceTimersByTime(OPENING_FRAME_MS);
    });
    display.reveal();

    await act(async () => {
      jest.advanceTimersByTime(SETTLE_MS);
    });

    expect(document.activeElement).toBe(screen.getByTestId('attendee-email'));
  });
});
