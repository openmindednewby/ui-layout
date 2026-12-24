import React from 'react';

import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';
import { TYPE_SCALE_BREAKPOINT } from '../constants';

const styles = StyleSheet.create({
  root: { borderRadius: 12, borderWidth: 1, padding: 14 },
  head: { marginBottom: 6 },
  metaRow: { alignItems: 'center', columnGap: 12, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10, rowGap: 6 },
  meta: { flexShrink: 1, fontSize: 13, lineHeight: 18 },
  split: { gap: 12 },
  splitWide: { alignItems: 'flex-start', flexDirection: 'row' },
  cell: { gap: 8, minWidth: 0 },
  cellWide: { flexBasis: 0, flexGrow: 1 },
  row: { alignItems: 'center', borderTopWidth: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', marginTop: 10, paddingVertical: 8 },
  group: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  groupNarrow: { width: '100%' },
  band: { borderTopWidth: 1, marginTop: 6, paddingTop: 8 },
});

export interface ActionCardColors {
  border: string;
  surface: string;
  muted: string;
}

export interface ActionCardProps {
  head: React.ReactNode;
  meta?: string;
  metaAside?: React.ReactNode;
  media?: React.ReactNode;
  facts?: React.ReactNode;
  actions?: React.ReactNode;
  trailingActions?: React.ReactNode;
  details?: React.ReactNode;
  footer?: React.ReactNode;
  colors?: ActionCardColors;
  testID: string;
}

const isSet = (node: React.ReactNode): boolean => node !== undefined && node !== null && node !== false;

/** A record card: head, a meta line with an aside, pictures beside key facts (stacked when narrow), a ruled button row, a details slot and a footer. */
export const ActionCard = ({ head, meta, metaAside, media, facts, actions, trailingActions, details, footer, colors, testID }: ActionCardProps): React.ReactElement => {
  const { theme } = useUi();
  const wide = useWindowDimensions().width >= TYPE_SCALE_BREAKPOINT;
  const look = colors ?? { border: theme.colors.border, muted: theme.colors.textSecondary, surface: theme.colors.surface };
  const cell = [styles.cell, wide ? styles.cellWide : null];
  const group = [styles.group, wide ? null : styles.groupNarrow];
  const hasMeta = isSet(meta) || isSet(metaAside);
  const hasRow = isSet(actions) || isSet(trailingActions);
  return (
    <View style={[styles.root, { backgroundColor: look.surface, borderColor: look.border }, cornerStyle(theme, 'card')]} testID={testID}>
      <View style={styles.head}>{head}</View>
      {hasMeta ? <View style={styles.metaRow} testID={`${testID}-metarow`}>{isSet(meta) ? <Text style={[styles.meta, { color: look.muted }]} testID={`${testID}-meta`}>{meta}</Text> : <View />}{metaAside}</View> : null}
      {isSet(media) || isSet(facts) ? (
        <View style={[styles.split, wide ? styles.splitWide : null]} testID={`${testID}-split`}>
          {isSet(media) ? <View style={cell} testID={`${testID}-media`}>{media}</View> : null}
          {isSet(facts) ? <View style={cell} testID={`${testID}-facts`}>{facts}</View> : null}
        </View>
      ) : null}
      {hasRow ? (
        <View style={[styles.row, { borderTopColor: look.border }]} testID={`${testID}-actions`}>
          {isSet(actions) ? <View style={group}>{actions}</View> : null}
          {isSet(trailingActions) ? <View style={group}>{trailingActions}</View> : null}
        </View>
      ) : null}
      {isSet(details) ? <View style={[styles.band, { borderTopColor: look.border }]} testID={`${testID}-details`}>{details}</View> : null}
      {isSet(footer) ? <View style={[styles.band, { borderTopColor: look.border }]} testID={`${testID}-footer`}>{footer}</View> : null}
    </View>
  );
};

export default ActionCard;
