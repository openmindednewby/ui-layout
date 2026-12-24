import { createContext, useContext } from 'react';

/** Opt-in look of the check rows of a flow chart; an omitted field keeps the default. */
export interface FlowRowLook {
  /** Draws `status` before the title, as an icon slot. */
  statusFirst?: boolean;
  /** Fixed width of the title column in px, used only while the chart is wide. */
  titleWidth?: number;
  /** One border width on all four sides instead of the thick left edge. */
  evenBorder?: boolean;
  /** `md` draws reason and meta at 14 px instead of 12 px. */
  detailSize?: 'sm' | 'md';
}

/** Opt-in look of a flow chart: the gap between steps in px and the look of its check rows. */
export interface FlowChartLook {
  stepGap?: number;
  row?: FlowRowLook;
}

interface FlowRowContext {
  look?: FlowRowLook;
  wide: boolean;
}

const NO_LOOK: FlowRowContext = { wide: false };
const EVEN_EDGE = 1;
const EVEN_PADDING_X = 12;
const LEAD_GAP = 12;
const DETAIL_FONT = 14;

/** The row look a flow chart hands to the check rows inside it. */
export const FlowRowLookContext = createContext<FlowRowContext>(NO_LOOK);

/** Style overrides of one check row, each null when the look keeps the default. */
export interface FlowRowStyles {
  row: object | null;
  main: object | null;
  head: object | null;
  small: object | null;
  statusFirst: boolean;
}

/** The style overrides the chart around a row asks for. */
export function useFlowRowStyles(): FlowRowStyles {
  const { look, wide } = useContext(FlowRowLookContext);
  const column = wide && look?.titleWidth !== undefined ? look.titleWidth : undefined;
  return {
    row: look?.evenBorder === true ? { borderLeftWidth: EVEN_EDGE, columnGap: LEAD_GAP, paddingHorizontal: EVEN_PADDING_X } : null,
    main: column === undefined ? null : { flexBasis: column, flexGrow: 0, flexShrink: 0 },
    head: look?.statusFirst === true ? { flexWrap: 'nowrap', gap: LEAD_GAP } : null,
    small: look?.detailSize === 'md' ? { fontSize: DETAIL_FONT } : null,
    statusFirst: look?.statusFirst === true,
  };
}
