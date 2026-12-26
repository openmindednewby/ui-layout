import React, { useState } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { hideDialogsAtOpen } from '../__testing__/hiddenAtOpen';

import { BottomSheet } from './BottomSheet';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));
jest.mock('@dloizides/ui-motion', () => jest.requireActual<{ mockEnterExitModule: () => object }>('../__testing__/mockEnterExit').mockEnterExitModule());

const SETTLE_MS = 1000;
const OPENING_FRAME_MS = 20;

const Harness = ({ initialFocusTestID }: { initialFocusTestID?: string }): React.ReactElement => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button data-testid="opener" type="button" onClick={() => setOpen(true)} />
      <BottomSheet initialFocusTestID={initialFocusTestID} title="Filters" visible={open} onClose={() => setOpen(false)}>
        <input data-testid="sheet-name" />
        <input data-testid="sheet-email" />
      </BottomSheet>
    </>
  );
};

async function settle(): Promise<void> {
  await act(async () => {
    jest.advanceTimersByTime(SETTLE_MS);
  });
}

async function openHiddenThenShow(): Promise<void> {
  const opener = screen.getByTestId('opener');
  opener.focus();
  const display = hideDialogsAtOpen();
  fireEvent.click(opener);
  await act(async () => {
    jest.advanceTimersByTime(OPENING_FRAME_MS);
  });
  display.reveal();
}

describe('BottomSheet focus', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('with initialFocusTestID and the sheet hidden on the opening frame, focuses that element once shown', async () => {
    render(<Harness initialFocusTestID="sheet-email" />);
    await openHiddenThenShow();

    await settle();

    expect(document.activeElement).toBe(screen.getByTestId('sheet-email'));
  });

  it('with Escape pressed from a field in the sheet, returns focus to the opener after the exit animation', async () => {
    render(<Harness />);
    await openHiddenThenShow();
    await settle();
    screen.getByTestId('sheet-name').focus();

    fireEvent.keyDown(document, { key: 'Escape' });
    await settle();

    expect(screen.queryByTestId('bottom-sheet')).toBeNull();
    expect(document.activeElement).toBe(screen.getByTestId('opener'));
  });
});
