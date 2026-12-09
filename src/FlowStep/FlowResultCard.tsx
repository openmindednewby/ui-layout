import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

const BORDER = 2;
const RADIUS = 10;
const PAD = 12;
const GAP = 6;
const LINK_GAP = 14;
const BADGE_MARGIN = 2;
const TITLE_FONT = 14;
const SMALL_FONT = 12;

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS, borderWidth: BORDER, flexGrow: 1, padding: PAD },
  label: { fontSize: SMALL_FONT },
  line: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  badges: { marginVertical: BADGE_MARGIN },
  title: { fontSize: TITLE_FONT, fontWeight: '700' },
  links: { alignItems: 'center', columnGap: LINK_GAP, flexDirection: 'row', flexWrap: 'wrap' },
});

export interface FlowResultCardColors {
  surface: string;
  border: string;
  text: string;
  muted: string;
}

export interface FlowResultCardProps {
  label: string;
  title: string;
  colors: FlowResultCardColors;
  testID: string;
  status?: React.ReactNode;
  badges?: React.ReactNode;
  reason?: string;
  actions?: React.ReactNode;
  links?: React.ReactNode;
  children?: React.ReactNode;
}

/** The result card a flow chart leads to: label, title and status, badges, reason, actions, links and a slot. */
export const FlowResultCard = ({ label, title, colors, testID, status, badges, reason, actions, links, children }: FlowResultCardProps): React.ReactElement => (
  <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]} testID={testID}>
    <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
    <View style={styles.line} testID={`${testID}-head`}><Text style={[styles.title, { color: colors.text }]}>{title}</Text>{status}</View>
    {badges === undefined ? null : <View style={[styles.line, styles.badges]}>{badges}</View>}
    {reason === undefined ? null : <Text style={[styles.label, { color: colors.muted }]} testID={`${testID}-reason`}>{reason}</Text>}
    {actions === undefined ? null : <View style={styles.line} testID={`${testID}-actions`}>{actions}</View>}
    {links === undefined ? null : <View style={styles.links} testID={`${testID}-links`}>{links}</View>}
    {children}
  </View>
);
