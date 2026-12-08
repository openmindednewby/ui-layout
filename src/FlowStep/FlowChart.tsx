import React from 'react';

import { StyleSheet, View } from 'react-native';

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
  slot: { flex: 1, justifyContent: 'center' },
  half: { width: LINK_W / 2 },
  outlet: { left: LINK_W / 2, position: 'absolute', right: 0, top: '50%' },
  trunk: { left: LINK_W / 2, position: 'absolute' },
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

const WideLinks = ({ count, colors, pathFirst }: { count: number; colors: FlowChartColors; pathFirst: boolean }): React.ReactElement => {
  const inset = `${50 / Math.max(count, 1)}%` as const;
  return (
    <View style={styles.links}>
      <View style={[styles.trunk, { bottom: inset, top: inset }, edge(colors.line, LINE, true)]} />
      {Array.from({ length: count }, (_, i) => {
        const red = pathFirst && i === 0;
        return <View key={i} style={styles.slot}><View style={[styles.half, edge(red ? colors.path : colors.line, red ? PATH : LINE, false)]} /></View>;
      })}
      <View style={[styles.outlet, edge(pathFirst ? colors.path : colors.line, pathFirst ? PATH : LINE, false)]} />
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
