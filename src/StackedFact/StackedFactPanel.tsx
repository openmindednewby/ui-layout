import React from 'react';

import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { LAYOUT_COLLAPSE_BREAKPOINT } from '../constants';
import { StackedFact } from './StackedFact';

const styles = StyleSheet.create({
  strip: { columnGap: 16, flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 12, rowGap: 12 },
  oneLine: { flexWrap: 'nowrap' },
  actions: { alignItems: 'flex-start', columnGap: 24, flexDirection: 'row', flexWrap: 'wrap', paddingTop: 12, rowGap: 12 },
  trailing: { marginLeft: 'auto' },
  fullSlot: { width: '100%' },
});

export interface StackedFactItem {
  key: string;
  label: string;
  value: React.ReactNode;
}

export interface StackedFactPanelProps {
  facts: readonly StackedFactItem[];
  testID: string;
  factTestIdPrefix: string;
  actions?: readonly StackedFactItem[];
  trailing?: readonly StackedFactItem[];
}

/** Facts on one line when wide, then actions; narrow gives each action and trailing fact its own line. */
export const StackedFactPanel = ({ facts, testID, factTestIdPrefix, actions = [], trailing = [] }: StackedFactPanelProps): React.ReactElement => {
  const { theme } = useUi();
  const wide = useWindowDimensions().width >= LAYOUT_COLLAPSE_BREAKPOINT;
  const factOf = (item: StackedFactItem, shared: boolean, full = false, standalone = false): React.ReactElement => (
    <StackedFact full={full} standalone={standalone} key={item.key} label={item.label} shared={shared} testID={`${factTestIdPrefix}${item.key}`} value={item.value} />
  );
  return (
    <View>
      <View style={[styles.strip, wide ? styles.oneLine : null, { borderBottomColor: theme.colors.border, borderBottomWidth: StyleSheet.hairlineWidth }]} testID={`${testID}-facts`}>
        {facts.map((item) => factOf(item, wide))}
      </View>
      <View style={styles.actions} testID={`${testID}-actions`}>
        {actions.map((item) => factOf(item, false, !wide))}
        {trailing.map((item) => <View key={item.key} style={wide ? styles.trailing : styles.fullSlot}>{factOf(item, false, false, true)}</View>)}
      </View>
    </View>
  );
};
