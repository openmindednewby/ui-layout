export interface GridMeasure {
  width: number | null;
  settling: boolean;
}

export const UNMEASURED: GridMeasure = { width: null, settling: false };

/** The next grid width after a layout: a zero width stays unmeasured, and a width that grew right after the grid changed its own column count is ignored (the grid caused it). */
export function nextGridMeasure(prev: GridMeasure, measured: number, columnsAt: (width: number | null) => number): GridMeasure {
  if (measured <= 0) return prev;
  if (prev.settling && prev.width !== null && measured > prev.width) return { ...prev, settling: false };
  if (measured === prev.width) return prev.settling ? { ...prev, settling: false } : prev;
  return { width: measured, settling: columnsAt(measured) !== columnsAt(prev.width) };
}
