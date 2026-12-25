import React from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { UiText as Text } from '@dloizides/ui-feedback';

import { MIN_TARGET_PX } from '../constants';

const EDGE_PX = 4;
const RADIUS = 8;
const GAP = 8;
const PAD_H = 10;
const PAD_V = 6;
const TITLE_FONT = 13;
const REASON_FONT = 12;

const styles = StyleSheet.create({
  node: { borderRadius: RADIUS, borderWidth: 1, gap: GAP, overflow: 'hidden', paddingHorizontal: PAD_H, paddingVertical: PAD_V },
  edge: { bottom: 0, left: 0, position: 'absolute', top: 0, width: EDGE_PX },
  slim: { paddingVertical: 0 },
  head: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: GAP, justifyContent: 'space-between', minHeight: MIN_TARGET_PX },
  title: { flexShrink: 1, fontSize: TITLE_FONT, fontWeight: '600' },
  reason: { fontSize: REASON_FONT },
  meta: { flexGrow: 1, fontSize: REASON_FONT, textAlign: 'right' },
  actions: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

/** The colours of a flow step; the edge marks a step that waits. */
export interface FlowStepColors {
  surface: string;
  border: string;
  edge: string;
  text: string;
  muted: string;
  tint?: string;
}

export interface FlowStepProps {
  title: string;
  status: React.ReactNode;
  colors: FlowStepColors;
  testID: string;
  reason?: string;
  waiting?: boolean;
  slim?: boolean;
  actions?: React.ReactNode;
  onPress?: () => void;
  accessibilityHint?: string;
  meta?: string;
  tinted?: boolean;
}

/** One step of a flow chart: name, status and an optional meta line; a reason and an action slot while it waits; a slim row once settled. */
export const FlowStep = ({ title, status, colors, testID, reason, waiting = false, slim = false, actions, onPress, accessibilityHint, meta, tinted = false }: FlowStepProps): React.ReactElement => {
  const head = <><Text style={[styles.title, { color: colors.text }]}>{title}</Text>{status}{meta === undefined ? null : <Text style={[styles.meta, { color: colors.muted }]} testID={`${testID}-meta`}>{meta}</Text>}</>;
  const fill = tinted && colors.tint !== undefined ? colors.tint : colors.surface;
  const pressable = onPress === undefined
    ? <View style={styles.head} testID={`${testID}-head`}>{head}</View>
    : <Pressable accessibilityHint={accessibilityHint} accessibilityLabel={title} accessibilityRole="button" style={styles.head} testID={`${testID}-head`} onPress={onPress}>{head}</Pressable>;
  const full = !slim;
  return (
    <View style={[styles.node, slim ? styles.slim : null, { backgroundColor: fill, borderColor: waiting ? colors.edge : colors.border }]} testID={testID}>
      {waiting ? <View style={[styles.edge, { backgroundColor: colors.edge }]} testID={`${testID}-edge`} /> : null}
      {pressable}
      {full && reason !== undefined ? <Text style={[styles.reason, { color: colors.muted }]} testID={`${testID}-reason`}>{reason}</Text> : null}
      {full && actions !== undefined ? <View style={styles.actions} testID={`${testID}-actions`}>{actions}</View> : null}
    </View>
  );
};
