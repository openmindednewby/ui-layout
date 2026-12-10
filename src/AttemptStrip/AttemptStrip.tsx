import React from 'react';

import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { attemptCardPaint } from './attemptCardPaint';

const GAP = 8;
const TOP_RULE = 4;
const RADIUS = 8;
const FONT_SIZE = 13;
const CARD_MIN_WIDTH = 148;

const styles = StyleSheet.create({
  strip: { marginBottom: 4, marginTop: 6 },
  row: { flexDirection: 'row', flexGrow: 1, gap: GAP },
  card: { borderRadius: RADIUS, borderTopWidth: TOP_RULE, borderWidth: 1, flexBasis: 0, flexGrow: 1, flexShrink: 0, gap: 2, minWidth: CARD_MIN_WIDTH, paddingHorizontal: 8, paddingVertical: 6 },
  title: { fontSize: FONT_SIZE, fontWeight: '700' },
  line: { fontSize: FONT_SIZE },
});

/** One card of the strip: title, when, one-line outcome, tone, and an optional slot under it. */
export interface AttemptStripItem {
  key: string;
  title: string;
  when: string;
  summary: string;
  tone?: BadgeTone;
  tinted?: boolean;
  footer?: React.ReactNode;
}

export interface AttemptStripProps {
  items: readonly AttemptStripItem[];
  accessibilityLabel: string;
  accessibilityHint?: string;
  testID: string;
}

/** A row of equal cards, at least 148 px each, that scrolls sideways when they do not fit; tone on a 4 px top rule. */
export const AttemptStrip = ({ items, accessibilityLabel, accessibilityHint, testID }: AttemptStripProps): React.ReactElement | null => {
  const { theme } = useUi();
  if (items.length === 0) return null;
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="list" style={styles.strip} testID={testID}>
      <ScrollView horizontal contentContainerStyle={styles.row} testID={`${testID}-scroller`}>
        {items.map((item) => {
          const paint = attemptCardPaint(theme, item.tone ?? BadgeTone.Neutral, item.tinted === true);
          return (
            <View key={item.key} accessibilityRole="none" style={[styles.card, paint]} testID={`${testID}-${item.key}`}>
              <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
              <Text style={[styles.line, { color: theme.colors.textSecondary }]}>{item.when}</Text>
              <Text style={[styles.line, { color: theme.colors.text }]}>{item.summary}</Text>
              {item.footer}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};
