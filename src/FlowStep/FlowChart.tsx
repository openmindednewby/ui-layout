import React, { useCallback, useMemo, useRef, useState } from 'react';

import { StyleSheet, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { FlowRowLookContext } from './flowRowLook';
import type { FlowChartLook } from './flowRowLook';

const LINK_W = 40;
const LINE = 1.5;
const PATH = 2;
const GAP = 6;
const RAIL_PAD = 16;
const RAIL_X = 5;
const TICK_W = 11;
const TICK_TOP = 21;
const RAIL_TOP = 22;
const RAIL_BOTTOM = 40;
const DEFAULT_RESULT_W = 330;
const MIN_STEPS_W = 260;

const styles = StyleSheet.create({
  wide: { alignItems: 'stretch', flexDirection: 'row' },
  steps: { flex: 1, gap: GAP, minWidth: 0 },
  step: { flexBasis: 'auto', flexGrow: 1, flexShrink: 0, justifyContent: 'center', minWidth: 0 },
  natural: { flexGrow: 0 },
  equal: { flexBasis: 0, flexGrow: 1 },
  links: { width: LINK_W },
  rail: { gap: GAP, paddingLeft: RAIL_PAD },
  railLine: { bottom: RAIL_BOTTOM, left: RAIL_X, position: 'absolute', top: RAIL_TOP },
  railItem: { minWidth: 0 },
  stack: { gap: GAP },
  tick: { left: -TICK_W, position: 'absolute', top: TICK_TOP, width: TICK_W },
});

/** The line colours of a flow chart; `path` draws the first step's way into the result. */
export interface FlowChartColors {
  line: string;
  path: string;
}

export interface FlowChartProps {
  steps: readonly React.ReactElement[];
  result: React.ReactElement;
  wide: boolean;
  colors: FlowChartColors;
  testID: string;
  resultWidth?: number;
  pathFirst?: boolean;
  rail?: boolean;
  equalRows?: boolean;
  look?: FlowChartLook;
}

type ChartParts<K extends keyof FlowChartProps> = Omit<Required<Omit<FlowChartProps, 'look'>>, K> & { gap: object | null };

const edge = (color: string, width: number, vertical: boolean): object => (vertical ? { borderLeftColor: color, borderLeftWidth: width } : { borderTopColor: color, borderTopWidth: width });

const VIEW_H = 100;
const MID = VIEW_H / 2;
const CURVE_IN = 24;
const CURVE_OUT = 16;
const CURVE_LINE = 1.2;

/** The curved connector path from a step at height `y` into the result's middle, in a 40 x 100 view box. */
export function curvePath(y: number): string {
  return `M0 ${y} C${CURVE_IN} ${y} ${CURVE_OUT} ${MID} ${LINK_W} ${MID}`;
}

/** The height every step takes when rows are equal: the tallest measured step, or 0 until every step is measured. */
export function tallestOf(boxes: readonly (StepBox | undefined)[], count: number): number {
  if (count === 0 || boxes.length < count) return 0;
  const heights = boxes.slice(0, count).map((box) => box?.height ?? 0);
  return heights.includes(0) ? 0 : Math.max(...heights);
}

/** A measured step box inside the steps column. */
export interface StepBox {
  y: number;
  height: number;
}

/** The connector start heights in the 100-high view box: each measured step's centre, else even spacing until every step is measured. */
export function linkYsOf(boxes: readonly (StepBox | undefined)[], count: number, total: number): number[] {
  const even = VIEW_H / Math.max(count, 1);
  const measured = total > 0 && boxes.length === count && boxes.every((box) => box !== undefined);
  return Array.from({ length: count }, (_, i) => {
    const box = boxes[i];
    return measured && box !== undefined ? ((box.y + box.height / 2) / total) * VIEW_H : even * (i + 0.5);
  });
}

const WideLinks = ({ ys, colors, pathFirst }: { ys: readonly number[]; colors: FlowChartColors; pathFirst: boolean }): React.ReactElement => (
  <View style={styles.links} testID="flow-chart-links">
    <Svg height="100%" preserveAspectRatio="none" viewBox={`0 0 ${LINK_W} ${VIEW_H}`} width={LINK_W}>
      {ys.map((y, i) => {
        const red = pathFirst && i === 0;
        return <Path key={i} d={curvePath(y)} fill="none" stroke={red ? colors.path : colors.line} strokeWidth={red ? PATH : CURVE_LINE} vectorEffect="non-scaling-stroke" />;
      })}
    </Svg>
  </View>
);

function useStepBoxes(): { boxes: readonly (StepBox | undefined)[]; total: number; measure: (i: number) => (event: LayoutChangeEvent) => void; measureTotal: (event: LayoutChangeEvent) => void } {
  const [boxes, setBoxes] = useState<readonly (StepBox | undefined)[]>([]);
  const [total, setTotal] = useState(0);
  const width = useRef(0);
  const measure = useCallback((i: number) => (event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    setBoxes((current) => (current[i]?.y === y && current[i]?.height === height ? current : Object.assign([...current], { [i]: { y, height } })));
  }, []);
  const measureTotal = useCallback((event: LayoutChangeEvent) => {
    const { height, width: next } = event.nativeEvent.layout;
    if (width.current !== 0 && width.current !== next) setBoxes([]);
    width.current = next;
    setTotal(height);
  }, []);
  return { boxes, total, measure, measureTotal };
}

function stepStyle(equalRows: boolean, tallest: number): object[] {
  if (!equalRows) return [styles.step];
  return tallest > 0 ? [styles.step, styles.equal, { minHeight: tallest }] : [styles.step, styles.natural];
}

const WideChart = ({ steps, result, colors, testID, resultWidth, pathFirst, equalRows, gap }: ChartParts<'wide' | 'rail'>): React.ReactElement => {
  const { boxes, total, measure, measureTotal } = useStepBoxes();
  const rowStyle = stepStyle(equalRows, tallestOf(boxes, steps.length));
  return (
    <View style={styles.wide} testID={testID}>
      <View style={[styles.steps, gap]} onLayout={measureTotal}>{steps.map((step, i) => <View key={step.key} style={rowStyle} testID={`${testID}-step`} onLayout={measure(i)}>{step}</View>)}</View>
      <WideLinks colors={colors} pathFirst={pathFirst} ys={linkYsOf(boxes.slice(0, steps.length), steps.length, total)} />
      <View style={{ width: resultWidth }} testID={`${testID}-result`}>{result}</View>
    </View>
  );
};

const Tick = ({ red, colors }: { red: boolean; colors: FlowChartColors }): React.ReactElement => <View style={[styles.tick, edge(red ? colors.path : colors.line, red ? PATH : LINE, false)]} />;

/** True when a chart `width` px wide (0 = not measured yet) leaves the steps at least their minimum width beside the links and the result. */
export function fitsWide(width: number, resultWidth: number): boolean {
  return width === 0 || width - LINK_W - resultWidth >= MIN_STEPS_W;
}

const RailChart = ({ steps, result, colors, testID, pathFirst, gap }: ChartParts<'wide' | 'resultWidth' | 'rail' | 'equalRows'>): React.ReactElement => (
  <View style={[styles.rail, gap]} testID={testID}>
    <View style={[styles.railLine, edge(colors.line, LINE, true)]} testID={`${testID}-rail`} />
    {steps.map((step, i) => <View key={step.key} style={styles.railItem}><Tick colors={colors} red={pathFirst && i === 0} />{step}</View>)}
      <View style={styles.railItem} testID={`${testID}-result`}><Tick colors={colors} red={pathFirst} />{result}</View>
  </View>
);

const StackChart = ({ steps, result, testID, gap }: Pick<FlowChartProps, 'steps' | 'result' | 'testID'> & { gap: object | null }): React.ReactElement => (
  <View style={[styles.stack, gap]} testID={testID}>
    {steps}
    <View testID={`${testID}-result`}>{result}</View>
  </View>
);

/** A flow chart: steps joined by lines to one result; side by side with a full-height result when wide and the measured width fits (a step never shrinks below its content), else a rail into the result below, or a plain stack with a full-width result when `rail` is false; `equalRows` gives wide steps the tallest step's height. */
export const FlowChart = ({ steps, result, wide, colors, testID, resultWidth = DEFAULT_RESULT_W, pathFirst = false, rail = true, equalRows = false, look }: FlowChartProps): React.ReactElement => {
  const [width, setWidth] = useState(0);
  const measureWidth = useCallback((event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width), []);
  const gap = look?.stepGap === undefined ? null : { gap: look.stepGap };
  const side = wide && fitsWide(width, resultWidth);
  const rowLook = useMemo(() => ({ look: look?.row, wide: side }), [look?.row, side]);
  const stacked = rail ? <RailChart gap={gap} colors={colors} pathFirst={pathFirst} result={result} steps={steps} testID={testID} /> : <StackChart gap={gap} result={result} steps={steps} testID={testID} />;
  const chart = side
    ? <WideChart gap={gap} colors={colors} equalRows={equalRows} pathFirst={pathFirst} result={result} resultWidth={resultWidth} steps={steps} testID={testID} />
    : stacked;
  return <View testID={`${testID}-box`} onLayout={measureWidth}><FlowRowLookContext.Provider value={rowLook}>{chart}</FlowRowLookContext.Provider></View>;
};
