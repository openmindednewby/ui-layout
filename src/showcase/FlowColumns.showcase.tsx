import React from 'react';

import { View } from 'react-native';

import type { UiTheme } from '@dloizides/ui-feedback';

import { FlowColumns } from '../FlowColumns/FlowColumns';
import { FlowNodeLook } from '../FlowColumns/FlowNodeLook';

const WIDE_W = 900;
const NARROW_W = 320;

export interface FlowColumnsShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: inputs, rule and result in columns, side by side and stacked. */
export const FlowColumnsShowcase = ({ theme }: FlowColumnsShowcaseProps): React.ReactElement => {
  const colors = { surface: theme.colors.surface, border: theme.colors.border, strong: theme.colors.text, text: theme.colors.text, muted: theme.colors.textSecondary, line: theme.colors.textSecondary };
  const columns = [
    { key: 'in', weight: 1.3, nodes: [{ key: 'a', title: 'Document', detail: 'Passed, 2 runs', edge: theme.colors.text }, { key: 'b', title: 'Screening', detail: 'Needs review' }] },
    { key: 'rule', nodes: [{ key: 'r', caption: 'Rule', title: 'Any check needs review', look: FlowNodeLook.Box }] },
    { key: 'out', nodes: [{ key: 'o', caption: 'Result now', title: 'Awaiting review', look: FlowNodeLook.Strong }, { key: 'n', caption: 'Next', title: 'A person decides', look: FlowNodeLook.Dashed }] },
  ];
  return (
    <View>
      <View style={{ width: WIDE_W }}><FlowColumns wide colors={colors} columns={columns} testID="flow-columns-wide" /></View>
      <View style={{ width: NARROW_W }}><FlowColumns colors={colors} columns={columns} testID="flow-columns-narrow" wide={false} /></View>
    </View>
  );
};
