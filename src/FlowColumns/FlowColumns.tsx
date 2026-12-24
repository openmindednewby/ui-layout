import React from 'react';

import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { FlowNodeLook } from './FlowNodeLook';

const styles = StyleSheet.create({
  wide: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  narrow: { alignItems: 'stretch', flexDirection: 'column', gap: 6 },
  column: { gap: 6, minWidth: 0 },
  step: { borderLeftWidth: 4, borderRadius: 6, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 4 },
  box: { borderRadius: 8, borderWidth: 1.5, padding: 8 },
  strong: { borderRadius: 8, borderWidth: 2, padding: 8 },
  dashed: { borderRadius: 8, borderStyle: 'dashed', borderWidth: 1.5, padding: 8 },
  text: { fontSize: 13, lineHeight: 19 },
  title: { fontWeight: '700' },
  across: { alignItems: 'center', flexDirection: 'row', width: 24 },
  down: { alignItems: 'center', alignSelf: 'center', height: 16 },
  lineAcross: { flex: 1, height: 2 },
  lineDown: { flex: 1, width: 2 },
  headAcross: { borderBottomColor: 'transparent', borderBottomWidth: 5, borderLeftWidth: 5, borderTopColor: 'transparent', borderTopWidth: 5 },
  headDown: { borderLeftColor: 'transparent', borderLeftWidth: 5, borderRightColor: 'transparent', borderRightWidth: 5, borderTopWidth: 5 },
});

/** The colours of a column flow; `strong` outlines the boxes, `line` draws the arrows. */
export interface FlowColumnsColors {
  surface: string;
  border: string;
  strong: string;
  text: string;
  muted: string;
  line: string;
}

export interface FlowColumnNode {
  key: string;
  title: string;
  caption?: string;
  detail?: string;
  edge?: string;
  look?: FlowNodeLook;
}

export interface FlowColumn {
  key: string;
  nodes: readonly FlowColumnNode[];
  weight?: number;
}

export interface FlowColumnsProps {
  columns: readonly FlowColumn[];
  colors: FlowColumnsColors;
  wide: boolean;
  testID: string;
}

const Arrow = ({ color, wide, testID }: { color: string; wide: boolean; testID: string }): React.ReactElement => (
  <View aria-hidden style={wide ? styles.across : styles.down} testID={testID}>
    <View style={[wide ? styles.lineAcross : styles.lineDown, { backgroundColor: color }]} />
    <View style={wide ? [styles.headAcross, { borderLeftColor: color }] : [styles.headDown, { borderTopColor: color }]} />
  </View>
);

function borderOf(look: FlowNodeLook, colors: FlowColumnsColors, edge: string | undefined): ViewStyle {
  if (look === FlowNodeLook.Step) return { borderColor: colors.border, borderLeftColor: edge ?? colors.line };
  return { borderColor: look === FlowNodeLook.Dashed ? colors.line : colors.strong };
}

const FlowColumnNodeView = ({ node, colors, testID }: { node: FlowColumnNode; colors: FlowColumnsColors; testID: string }): React.ReactElement => {
  const look = node.look ?? FlowNodeLook.Step;
  return (
    <View style={[styles[look], { backgroundColor: colors.surface }, borderOf(look, colors, node.edge)]} testID={testID}>
      {node.caption === undefined ? null : <Text style={[styles.text, { color: colors.muted }]}>{node.caption}</Text>}
      <Text style={[styles.text, look === FlowNodeLook.Dashed ? null : styles.title, { color: colors.text }]}>{node.title}</Text>
      {node.detail === undefined ? null : <Text style={[styles.text, { color: colors.muted }]}>{node.detail}</Text>}
    </View>
  );
};

/** A flow read in columns, such as inputs, rule and result: side by side with arrows between them when `wide`, else stacked with the arrows pointing down. */
export const FlowColumns = ({ columns, colors, wide, testID }: FlowColumnsProps): React.ReactElement => (
  <View style={wide ? styles.wide : styles.narrow} testID={testID}>
    {columns.map((column, i) => (
      <React.Fragment key={column.key}>
        {i === 0 ? null : <Arrow color={colors.line} testID={`${testID}-arrow`} wide={wide} />}
        <View style={[styles.column, wide ? { flexBasis: 0, flexGrow: column.weight ?? 1, flexShrink: 1 } : null]} testID={`${testID}-${column.key}`}>
          {column.nodes.map((node) => <FlowColumnNodeView key={node.key} colors={colors} node={node} testID={`${testID}-node-${node.key}`} />)}
        </View>
      </React.Fragment>
    ))}
  </View>
);
