import { INITIAL_RESERVE, reserveAfterLayout, shouldReserve } from './compactReserve';

const WIDTH = 360;
const BASE_HEIGHT = 112;
const TALLER_HEIGHT = 176;
const NARROWER = 260;

describe('reserveAfterLayout', () => {
  it('on the first unreserved layout, records the natural height and starts reserving', () => {
    const state = reserveAfterLayout(INITIAL_RESERVE, { width: WIDTH, height: BASE_HEIGHT }, false);

    expect(shouldReserve(state)).toBe(true);
  });

  it('when reserving makes the compact content taller, drops the reservation', () => {
    const measured = reserveAfterLayout(INITIAL_RESERVE, { width: WIDTH, height: BASE_HEIGHT }, false);

    const state = reserveAfterLayout(measured, { width: WIDTH, height: TALLER_HEIGHT }, true);

    expect(shouldReserve(state)).toBe(false);
  });

  it('when reserving keeps the compact content at its natural height, keeps the reservation', () => {
    const measured = reserveAfterLayout(INITIAL_RESERVE, { width: WIDTH, height: BASE_HEIGHT }, false);

    const state = reserveAfterLayout(measured, { width: WIDTH, height: BASE_HEIGHT }, true);

    expect(shouldReserve(state)).toBe(true);
  });

  it('after a drop, an unreserved layout at the same width stays dropped', () => {
    const measured = reserveAfterLayout(INITIAL_RESERVE, { width: WIDTH, height: BASE_HEIGHT }, false);
    const dropped = reserveAfterLayout(measured, { width: WIDTH, height: TALLER_HEIGHT }, true);

    const state = reserveAfterLayout(dropped, { width: WIDTH, height: BASE_HEIGHT }, false);

    expect(shouldReserve(state)).toBe(false);
  });

  it('when the width changes while reserved, stops reserving until the natural height is measured again', () => {
    const measured = reserveAfterLayout(INITIAL_RESERVE, { width: WIDTH, height: BASE_HEIGHT }, false);

    const state = reserveAfterLayout(measured, { width: NARROWER, height: TALLER_HEIGHT }, true);

    expect(shouldReserve(state)).toBe(false);
  });

  it('before any layout, does not reserve', () => {
    const state = INITIAL_RESERVE;

    const reserving = shouldReserve(state);

    expect(reserving).toBe(false);
  });
});
