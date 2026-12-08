import React from 'react';

import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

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

const styles = StyleSheet.create({
  wide: { alignItems: 'stretch', flexDirection: 'row' },
  steps: { flex: 1, gap: GAP, minWidth: 0 },
  step: { flex: 1, justifyContent: 'center', minWidth: 0 },
  links: { width: LINK_W },
  rail: { gap: GAP, paddingLeft: RAIL_PAD },
  railLine: { bottom: RAIL_BOTTOM, left: RAIL_X, position: 'absolute', top: RAIL_TOP },
  railItem: { minWidth: 0 },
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
}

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

const WideLinks = ({ count, colors, pathFirst }: { count: number; colors: FlowChartColors; pathFirst: boolean }): React.ReactElement => {
  const step = VIEW_H / Math.max(count, 1);
  return (
    <View style={styles.links} testID="flow-chart-links">
      <Svg height="100%" preserveAspectRatio="none" viewBox={`0 0 ${LINK_W} ${VIEW_H}`} width={LINK_W}>
        {Array.from({ length: count }, (_, i) => {
          const red = pathFirst && i === 0;
          return <Path key={i} d={curvePath(step * (i + 0.5))} fill="none" stroke={red ? colors.path : colors.line} strokeWidth={red ? PATH : CURVE_LINE} vectorEffect="non-scaling-stroke" />;
        })}
      </Svg>
    </View>
  );
};

const Tick = ({ red, colors }: { red: boolean; colors: FlowChartColors }): React.ReactElement => <View style={[styles.tick, edge(red ? colors.path : colors.line, red ? PATH : LINE, false)]} />;

/** A flow chart: steps joined by lines to one result; side by side with a full-height result when wide, a rail into the result below when narrow. */
export const FlowChart = ({ steps, result, wide, colors, testID, resultWidth = DEFAULT_RESULT_W, pathFirst = false }: FlowChartProps): React.ReactElement => {
  if (wide)
    return (
      <View style={styles.wide} testID={testID}>
        <View style={styles.steps}>{steps.map((step) => <View key={step.key} style={styles.step}>{step}</View>)}</View>
        <WideLinks colors={colors} count={steps.length} pathFirst={pathFirst} />
        <View style={{ width: resultWidth }} testID={`${testID}-result`}>{result}</View>
      </View>
    );
  return (
    <View style={styles.rail} testID={testID}>
      <View style={[styles.railLine, edge(colors.line, LINE, true)]} testID={`${testID}-rail`} />
      {steps.map((step, i) => <View key={step.key} style={styles.railItem}><Tick colors={colors} red={pathFirst && i === 0} />{step}</View>)}
      <View style={styles.railItem} testID={`${testID}-result`}><Tick colors={colors} red={pathFirst} />{result}</View>
    </View>
  );
};
