import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';

const BORDER = 2;
const RADIUS = 10;
const PAD = 10;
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
  large: { borderWidth: 1.5, paddingHorizontal: 18, paddingVertical: 14 },
  largeTitle: { fontSize: 18, lineHeight: 22 },
  largeReason: { fontSize: 14, marginTop: 4 },
  bottom: { gap: 10, marginTop: 'auto', paddingTop: 12 },
  stacked: { alignItems: 'stretch', flexDirection: 'column', flexWrap: 'nowrap', gap: 8, marginTop: 'auto', paddingTop: 12 },
  links: { alignItems: 'center', columnGap: LINK_GAP, flexDirection: 'row', flexWrap: 'wrap' },
});

export interface FlowResultCardColors {
  surface: string;
  border: string;
  text: string;
  muted: string;
}

/** Opt-in look of the result card: `lg` draws an 18 px title with more room; `actions` puts them at the card's bottom, in a row or stacked at full width. */
export interface FlowResultCardLook {
  size?: 'md' | 'lg';
  actions?: 'inline' | 'bottom' | 'stacked';
}

export interface FlowResultCardProps {
  /** Omitted, the card starts with its title. */
  label?: string;
  title: string;
  colors: FlowResultCardColors;
  testID: string;
  status?: React.ReactNode;
  badges?: React.ReactNode;
  reason?: string;
  actions?: React.ReactNode;
  links?: React.ReactNode;
  look?: FlowResultCardLook;
  children?: React.ReactNode;
}

const actionsStyle = (look: FlowResultCardLook | undefined): object | null => {
  if (look?.actions === 'bottom') return styles.bottom;
  return look?.actions === 'stacked' ? styles.stacked : null;
};

/** The result card a flow chart leads to: label, title and status, badges, reason, actions, links and a slot. */
export const FlowResultCard = ({ label, title, colors, testID, status, badges, reason, actions, links, look, children }: FlowResultCardProps): React.ReactElement => {
  const { theme } = useUi();
  const large = look?.size === 'lg';
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, cornerStyle(theme, 'panel'), large ? styles.large : null]} testID={testID}>
      {label === undefined ? null : <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>}
      <View style={styles.line} testID={`${testID}-head`}><Text style={[styles.title, large ? styles.largeTitle : null, { color: colors.text }]}>{title}</Text>{status}</View>
      {badges === undefined ? null : <View style={[styles.line, styles.badges]}>{badges}</View>}
      {reason === undefined ? null : <Text style={[styles.label, large ? styles.largeReason : null, { color: colors.muted }]} testID={`${testID}-reason`}>{reason}</Text>}
      {actions === undefined ? null : <View style={[styles.line, actionsStyle(look)]} testID={`${testID}-actions`}>{actions}</View>}
      {links === undefined ? null : <View style={styles.links} testID={`${testID}-links`}>{links}</View>}
      {children}
    </View>
  );
};
