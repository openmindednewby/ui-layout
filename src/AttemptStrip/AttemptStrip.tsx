import React from 'react';

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { attemptCardPaint, attemptCardPressPaint } from './attemptCardPaint';

import type { PressableStateCallbackType, StyleProp, ViewStyle } from 'react-native';

const GAP = 8;
const TOP_RULE = 4;
const RADIUS = 8;
const FONT_SIZE = 13;
const CARD_MIN_WIDTH = 148;
const RING = 2;
const PAD_X = 8;
const PAD_Y = 6;

const styles = StyleSheet.create({
  strip: { marginBottom: 4, marginTop: 6 },
  row: { flexDirection: 'row', flexGrow: 1, gap: GAP },
  card: { borderRadius: RADIUS, borderTopWidth: TOP_RULE, borderWidth: 1, flexBasis: 0, flexGrow: 1, flexShrink: 0, gap: 2, minWidth: CARD_MIN_WIDTH, paddingHorizontal: PAD_X, paddingVertical: PAD_Y },
  selected: { borderBottomWidth: RING, borderLeftWidth: RING, borderRightWidth: RING, paddingBottom: PAD_Y - 1, paddingHorizontal: PAD_X - 1 },
  title: { fontSize: FONT_SIZE, fontWeight: '700' },
  line: { fontSize: FONT_SIZE },
});

/** One card of the strip: title, when, one-line outcome, tone, an optional slot under it, and an opt-in press with a selected state. */
export interface AttemptStripItem {
  key: string;
  title: string;
  when: string;
  summary: string;
  tone?: BadgeTone;
  tinted?: boolean;
  footer?: React.ReactNode;
  onPress?: () => void;
  selected?: boolean;
}

export interface AttemptStripProps {
  items: readonly AttemptStripItem[];
  accessibilityLabel: string;
  accessibilityHint?: string;
  cardHint?: string;
  selectedRingColor?: string;
  testID: string;
}

interface CardProps {
  item: AttemptStripItem;
  cardHint?: string;
  ringColor?: string;
  testID: string;
}

const CardBody = ({ item }: { item: AttemptStripItem }): React.ReactElement => {
  const { theme } = useUi();
  return (
    <>
      <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
      <Text style={[styles.line, { color: theme.colors.textSecondary }]}>{item.when}</Text>
      <Text style={[styles.line, { color: theme.colors.text }]}>{item.summary}</Text>
      {item.footer}
    </>
  );
};

const AttemptCard = ({ item, cardHint, ringColor, testID }: CardProps): React.ReactElement => {
  const { theme } = useUi();
  const paint = attemptCardPaint(theme, item.tone ?? BadgeTone.Neutral, item.tinted === true);
  const selected = item.selected === true;
  if (item.onPress === undefined) {
    return <View accessibilityRole="none" style={[styles.card, paint]} testID={testID}><CardBody item={item} /></View>;
  }
  const styleOf = ({ hovered }: PressableStateCallbackType & { hovered?: boolean }): StyleProp<ViewStyle> => [styles.card, paint, selected ? styles.selected : null, attemptCardPressPaint(theme, { selected, hovered: hovered === true, ringColor })];
  return (
    <Pressable accessibilityHint={cardHint} accessibilityLabel={`${item.title}, ${item.when}, ${item.summary}`} accessibilityRole="button" accessibilityState={{ selected }} aria-pressed={selected} style={styleOf} testID={testID} onPress={item.onPress}>
      <CardBody item={item} />
    </Pressable>
  );
};

/** A row of equal cards, at least 148 px each, that scrolls sideways when they do not fit; tone on a 4 px top rule; a card with onPress is a button.
 * @param selectedRingColor Opt-in ring of the selected card; defaults to the theme's info ring. */
export const AttemptStrip = ({ items, accessibilityLabel, accessibilityHint, cardHint, selectedRingColor, testID }: AttemptStripProps): React.ReactElement | null => {
  if (items.length === 0) return null;
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="list" style={styles.strip} testID={testID}>
      <ScrollView horizontal contentContainerStyle={styles.row} testID={`${testID}-scroller`}>
        {items.map((item) => <AttemptCard key={item.key} cardHint={cardHint} item={item} ringColor={selectedRingColor} testID={`${testID}-${item.key}`} />)}
      </ScrollView>
    </View>
  );
};
