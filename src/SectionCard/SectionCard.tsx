import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';
import { bandedCardStyle, bandStyle, CardBody, headingInk } from './CardHeading';
import type { CardHeading } from './CardHeading';
import { cardBoxStyle, cardTitleStyle, useCardLook } from './CardLook';
import type { CardLook } from './CardLook';

const PILL_RADIUS = 999;

const styles = StyleSheet.create({
  aside: { flexShrink: 1, fontSize: 12 },
  card: { borderRadius: 8, borderWidth: 1, gap: 12, minWidth: 0, padding: 16 },
  count: { borderRadius: PILL_RADIUS, fontSize: 12, fontWeight: '600', paddingHorizontal: 8, paddingVertical: 2 },
  head: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  title: { fontSize: 15, fontWeight: '700' },
});

export interface SectionCardProps {
  /** Omitted, the card has no title row. */
  title?: string;
  testID: string;
  count?: string;
  aside?: string;
  look?: CardLook;
  heading?: CardHeading;
  children: React.ReactNode;
}

/** A bordered card with an optional bold title, count pill and muted aside line; `heading` adds a title icon, colour or filled band. */
export const SectionCard = ({ title, testID, count, aside, look, heading, children }: SectionCardProps): React.ReactElement => {
  const { theme } = useUi();
  const muted = { color: theme.colors.textSecondary };
  const resolved = useCardLook(look);
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, cornerStyle(theme, 'card'), cardBoxStyle(resolved), bandedCardStyle(heading)]} testID={testID}>
      {title === undefined ? null : <View style={[styles.head, bandStyle(heading)]}>
        {heading?.icon === undefined ? null : <View aria-hidden testID={`${testID}-icon`}>{heading.icon}</View>}
        <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }, cardTitleStyle(resolved), headingInk(heading)]} testID={`${testID}-title`}>{title}</Text>
        {count === undefined ? null : <Text style={[styles.count, muted, { backgroundColor: theme.colors.background }]} testID={`${testID}-count`}>{count}</Text>}
        {aside === undefined ? null : <Text style={[styles.aside, muted]} testID={`${testID}-aside`}>{aside}</Text>}
      </View>}
      <CardBody banded={heading?.band !== undefined} padding={cardBoxStyle(resolved).padding}>{children}</CardBody>
    </View>
  );
};
