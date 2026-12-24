import React from 'react';

import { StyleSheet, View } from 'react-native';

/** A filled title band across the top of a card. */
export interface CardBand {
  ground: string;
  ink: string;
}

/** Opt-in title look of a card: an icon before the title, a title colour and a filled band; an omitted field keeps the default. */
export interface CardHeading {
  icon?: React.ReactNode;
  color?: string;
  band?: CardBand;
}

const BODY_PADDING = 16;

const styles = StyleSheet.create({
  band: { paddingHorizontal: 16, paddingVertical: 11 },
  banded: { gap: 0, overflow: 'hidden', padding: 0 },
  body: { gap: 12 },
});

/** Box override of a card with a band; null without one. */
export const bandedCardStyle = (heading: CardHeading | undefined): object | null => (heading?.band === undefined ? null : styles.banded);

/** Style of the title row; null without a band. */
export const bandStyle = (heading: CardHeading | undefined): object[] | null =>
  heading?.band === undefined ? null : [styles.band, { backgroundColor: heading.band.ground }];

/** Title colour override; null when the heading names none. */
export const headingInk = (heading: CardHeading | undefined): { color: string } | null => {
  const color = heading?.color ?? heading?.band?.ink;
  return color === undefined ? null : { color };
};

/** The card's content: as it is, or in its own padded box under a band. */
export const CardBody = ({ banded, padding = BODY_PADDING, children }: { banded: boolean; padding?: number; children: React.ReactNode }): React.ReactElement =>
  banded ? <View style={[styles.body, { padding }]}>{children}</View> : <>{children}</>;
