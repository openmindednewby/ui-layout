import React, { useState } from 'react';

import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { attemptCardPaint, attemptCardPressPaint } from './attemptCardPaint';
import { StripEdgeFade } from './StripEdgeFade';
import { useStripScroll } from './useStripScroll';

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
  strip: { marginBottom: 4, marginTop: 6, position: 'relative' },
  row: { flexDirection: 'row', flexGrow: 1, gap: GAP },
  card: { borderRadius: RADIUS, borderTopWidth: TOP_RULE, borderWidth: 1, flexBasis: 0, flexGrow: 1, flexShrink: 0, gap: 2, minWidth: CARD_MIN_WIDTH, paddingHorizontal: PAD_X, paddingVertical: PAD_Y },
  selected: { borderBottomWidth: RING, borderLeftWidth: RING, borderRightWidth: RING, paddingBottom: PAD_Y - 1, paddingHorizontal: PAD_X - 1 },
  title: { fontSize: FONT_SIZE, fontWeight: '700' },
  line: { fontSize: FONT_SIZE },
  press: { gap: 2 },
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
  fadeColor?: string;
  testID: string;
}

interface CardProps {
  item: AttemptStripItem;
  cardHint?: string;
  ringColor?: string;
  width?: number;
  testID: string;
}

const CardText = ({ item }: { item: AttemptStripItem }): React.ReactElement => {
  const { theme } = useUi();
  return (
    <>
      <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
      <Text style={[styles.line, { color: theme.colors.textSecondary }]}>{item.when}</Text>
      <Text style={[styles.line, { color: theme.colors.text }]}>{item.summary}</Text>
    </>
  );
};

const pressProps = (item: AttemptStripItem, cardHint: string | undefined, testID: string): React.ComponentProps<typeof Pressable> & { 'aria-pressed': boolean } => {
  const selected = item.selected === true;
  return { accessibilityHint: cardHint, accessibilityLabel: `${item.title}, ${item.when}, ${item.summary}`, accessibilityRole: 'button', accessibilityState: { selected }, 'aria-pressed': selected, testID, onPress: item.onPress };
};

interface FramedCardProps extends CardProps {
  frame: StyleProp<ViewStyle>;
}

const FooterCard = ({ item, cardHint, ringColor, frame, testID }: FramedCardProps): React.ReactElement => {
  const { theme } = useUi();
  const [hovered, setHovered] = useState(false);
  const selected = item.selected === true;
  return (
    <View style={[frame, selected ? styles.selected : null, attemptCardPressPaint(theme, { selected, hovered, ringColor })]} testID={`${testID}-card`}>
      <Pressable {...pressProps(item, cardHint, testID)} style={styles.press} onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}>
        <CardText item={item} />
      </Pressable>
      {item.footer}
    </View>
  );
};

const AttemptCard = ({ item, cardHint, ringColor, width, testID }: CardProps): React.ReactElement => {
  const { theme } = useUi();
  const paint = attemptCardPaint(theme, item.tone ?? BadgeTone.Neutral, item.tinted === true);
  const selected = item.selected === true;
  const sized = width === undefined ? null : { flexBasis: 'auto' as const, flexGrow: 0, width };
  const frame = [styles.card, sized, paint];
  if (item.onPress === undefined) {
    return <View accessibilityRole="none" style={frame} testID={testID}><CardText item={item} />{item.footer}</View>;
  }
  if (item.footer !== undefined) return <FooterCard cardHint={cardHint} frame={frame} item={item} ringColor={ringColor} testID={testID} />;
  const styleOf = ({ hovered }: PressableStateCallbackType & { hovered?: boolean }): StyleProp<ViewStyle> => [frame, selected ? styles.selected : null, attemptCardPressPaint(theme, { selected, hovered: hovered === true, ringColor })];
  return (
    <Pressable {...pressProps(item, cardHint, testID)} style={styleOf}>
      <CardText item={item} />
    </Pressable>
  );
};

/** A row of equal cards, at least 148 px each, that scrolls sideways with a peek of the next card and an edge fade when they do not fit.
 * @param selectedRingColor Opt-in ring of the selected card; defaults to the theme's info ring.
 * @param fadeColor Colour the edge fade blends into; defaults to the theme surface. */
export const AttemptStrip = ({ items, accessibilityLabel, accessibilityHint, cardHint, selectedRingColor, fadeColor, testID }: AttemptStripProps): React.ReactElement | null => {
  const { theme } = useUi();
  const { cardWidth, edges, scrollerProps } = useStripScroll(items.length, CARD_MIN_WIDTH, GAP);
  if (items.length === 0) return null;
  const fade = fadeColor ?? theme.colors.surface;
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityRole="list" style={styles.strip} testID={testID}>
      <ScrollView horizontal contentContainerStyle={styles.row} testID={`${testID}-scroller`} {...scrollerProps}>
        {items.map((item) => <AttemptCard key={item.key} cardHint={cardHint} item={item} ringColor={selectedRingColor} width={cardWidth} testID={`${testID}-${item.key}`} />)}
      </ScrollView>
      {edges.start ? <StripEdgeFade color={fade} edge="start" testID={`${testID}-fade-start`} /> : null}
      {edges.end ? <StripEdgeFade color={fade} edge="end" testID={`${testID}-fade-end`} /> : null}
    </View>
  );
};
