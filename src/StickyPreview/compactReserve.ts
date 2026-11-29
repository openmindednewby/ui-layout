const HEIGHT_TOLERANCE_PX = 1;

export interface CompactReserve {
  width: number;
  baseHeight: number | undefined;
  dropped: boolean;
}

export interface ContentBox {
  width: number;
  height: number;
}

export const INITIAL_RESERVE: CompactReserve = { width: -1, baseHeight: undefined, dropped: false };

/** Next reserve state after the compact content lays out; a reservation that makes the content taller is dropped. */
export function reserveAfterLayout(state: CompactReserve, box: ContentBox, reserved: boolean): CompactReserve {
  if (box.width !== state.width) return { width: box.width, baseHeight: reserved ? undefined : box.height, dropped: false };
  if (state.baseHeight === undefined) return reserved ? state : { ...state, baseHeight: box.height };
  if (reserved && box.height > state.baseHeight + HEIGHT_TOLERANCE_PX) return { ...state, dropped: true };
  return state;
}

/** True when the toggle width may be reserved as trailing padding. */
export function shouldReserve(state: CompactReserve): boolean {
  return state.baseHeight !== undefined && !state.dropped;
}
