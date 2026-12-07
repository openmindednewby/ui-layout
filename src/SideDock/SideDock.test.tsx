import { fireEvent, render, screen } from '@testing-library/react';

import { SideDock } from './SideDock';

const TEST_ID = 'run-dock';
const TOP = 24;
const WINDOW_HEIGHT = 800;
const SHORT_WINDOW_HEIGHT = 300;
const MIN_DOCK_HEIGHT = 320;

function renderDock(onClose: () => void = jest.fn()): void {
  render(
    <SideDock main={<p>table</p>} testID={TEST_ID} title="Run" top={TOP} onClose={onClose}>
      <input data-testid="dock-field" />
    </SideDock>,
  );
}

describe('SideDock', () => {
  it('on open, focuses its Close button', () => {
    renderDock();

    expect(document.activeElement).toBe(screen.getByTestId(`${TEST_ID}-close`));
  });

  it('on open, scrolls the whole dock into view', () => {
    const scrollIntoView = jest.fn();
    Element.prototype.scrollIntoView = scrollIntoView;

    renderDock();

    expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
  });

  it('when Close is pressed, calls onClose', () => {
    const onClose = jest.fn();
    renderDock(onClose);

    fireEvent.click(screen.getByTestId(`${TEST_ID}-close`));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('on web, pins the dock to the viewport at its top offset', () => {
    renderDock();

    const style = getComputedStyle(screen.getByTestId(TEST_ID));

    expect([style.position, style.top]).toEqual(['sticky', `${TOP}px`]);
  });

  it('with a tall window, caps the dock at the window less the top gap on both sides', () => {
    Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: WINDOW_HEIGHT });
    window.dispatchEvent(new Event('resize'));

    renderDock();

    expect(getComputedStyle(screen.getByTestId(TEST_ID)).maxHeight).toBe(`${WINDOW_HEIGHT - TOP * 2}px`);
  });

  it('with a short window, keeps the dock at its minimum height', () => {
    Object.defineProperty(document.documentElement, 'clientHeight', { configurable: true, value: SHORT_WINDOW_HEIGHT });
    window.dispatchEvent(new Event('resize'));

    renderDock();

    expect(getComputedStyle(screen.getByTestId(TEST_ID)).maxHeight).toBe(`${MIN_DOCK_HEIGHT}px`);
  });
});
