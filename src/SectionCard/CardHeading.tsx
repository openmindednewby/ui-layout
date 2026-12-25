import React from 'react';

import { StyleSheet, View } from 'react-native';

import type { cardBoxStyle } from './CardLook';

/** A filled title band across the top of a card. */
export interface CardBand {
  ground: string;
  ink: string;
}

/** Opt-in title look of a card: an icon before the title, a title colour and weight, and a filled band; an omitted field keeps the default. */
export interface CardHeading {
  icon?: React.ReactNode;
  color?: string;
  weight?: '600' | '700';
  band?: CardBand;
}

const BODY_PADDING = 16;

const given = (style: object): object => Object.fromEntries(Object.entries(style).filter(([, value]) => value !== undefined));

const styles = StyleSheet.create({
  band: { paddingHorizontal: 16, paddingVertical: 11 },
  banded: { gap: 0, overflow: 'hidden', padding: 0 },
  body: { gap: 12 },
});

type CardBox = ReturnType<typeof cardBoxStyle>;

/** The card's box: as the look asks, or without padding and gap under a band, where the body carries them. */
export const headedCardStyle = (heading: CardHeading | undefined, { gap, padding, paddingVertical, ...box }: CardBox): object[] =>
  heading?.band === undefined ? [box, given({ gap, padding, paddingVertical })] : [box, styles.banded];

/** Style of the title row; null without a band. */
export const bandStyle = (heading: CardHeading | undefined): object[] | null =>
  heading?.band === undefined ? null : [styles.band, { backgroundColor: heading.band.ground }];

/** Title colour and weight; empty when the heading names neither. */
export const headingText = (heading: CardHeading | undefined): object => given({ color: heading?.color ?? heading?.band?.ink, fontWeight: heading?.weight });

/** The card's content: as it is, or in its own padded box under a band. */
export const CardBody = ({ banded, box, children }: { banded: boolean; box: CardBox; children: React.ReactNode }): React.ReactElement =>
  banded ? <View style={[styles.body, given({ gap: box.gap, padding: box.padding ?? BODY_PADDING, paddingVertical: box.paddingVertical })]}>{children}</View> : <>{children}</>;
