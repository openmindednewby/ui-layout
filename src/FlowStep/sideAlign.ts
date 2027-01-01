import { useCallback, useState } from 'react';

import type { LayoutChangeEvent, ViewStyle } from 'react-native';

const LINE_SLACK_PX = 1;
const FIRST_LINE: ViewStyle = { alignSelf: 'baseline' };

/** The side alignment of a row's text column and actions: the first line baseline once the actions wrap taller than the text, else null (centred). */
export function sideAlignStyle(actionsHeight: number, mainHeight: number): ViewStyle | null {
  return actionsHeight - mainHeight > LINE_SLACK_PX ? FIRST_LINE : null;
}

export interface SideAlign {
  style: ViewStyle | null;
  onMainLayout: (event: LayoutChangeEvent) => void;
  onActionsLayout: (event: LayoutChangeEvent) => void;
}

/** Measures the text column and the actions of a side row and returns the alignment both take. */
export function useSideAlign(): SideAlign {
  const [mainHeight, setMainHeight] = useState(0);
  const [actionsHeight, setActionsHeight] = useState(0);
  const onMainLayout = useCallback((event: LayoutChangeEvent) => { setMainHeight(event.nativeEvent.layout.height); }, []);
  const onActionsLayout = useCallback((event: LayoutChangeEvent) => { setActionsHeight(event.nativeEvent.layout.height); }, []);
  return { style: sideAlignStyle(actionsHeight, mainHeight), onMainLayout, onActionsLayout };
}
