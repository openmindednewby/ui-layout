import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { cornerStyle } from '../theme/themeLook';

const RADIUS = 12;
const PAD = 14;
const GAP = 8;
const TITLE_FONT = 14;

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS, borderWidth: 1, gap: GAP, minWidth: 0, padding: PAD },
  footer: { alignItems: 'flex-start', flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  head: { alignItems: 'center', flexDirection: 'row', gap: GAP },
  title: { flex: 1, fontSize: TITLE_FONT, fontWeight: '700' },
});

export interface WidgetCardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  testID?: string;
}

/** A titled card for one record or summary block, with an optional header slot and a record action footer. */
export const WidgetCard = ({ title, children, icon, headerRight, footer, testID }: WidgetCardProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, cornerStyle(theme, 'card')]} testID={testID}>
      <View style={styles.head}>
        {icon === undefined ? null : <View aria-hidden>{icon}</View>}
        <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        {headerRight}
      </View>
      {children}
      {footer === undefined ? null : <View style={styles.footer}>{footer}</View>}
    </View>
  );
};

export default WidgetCard;
