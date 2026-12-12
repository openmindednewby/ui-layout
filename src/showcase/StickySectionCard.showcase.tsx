import React from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { StickySectionCard } from '../StickySectionCard/StickySectionCard';

const COLUMN = 390;
const TALL_BODY = 480;

/** Showcase story: a flat section card and a lifted one with a filled label bar; each label band sticks to the top while its card scrolls. */
export const StickySectionCardShowcase = (): React.ReactElement => {
  const { colors } = useUi().theme;
  const ground = colors.background;
  return (
  <View style={{ gap: 16, width: COLUMN }}>
    <StickySectionCard ground={ground} label="showcase.stickySectionCard.first" testID="sticky-section-story-1"><View style={{ height: TALL_BODY }}><Text>showcase.stickySectionCard.body</Text></View></StickySectionCard>
    <StickySectionCard bar={{ ground: colors.text, ink: colors.surface }} ground={ground} label="showcase.stickySectionCard.second" lift={{ edge: colors.border, shadow: colors.border }} status={<Text>showcase.stickySectionCard.status</Text>} testID="sticky-section-story-2"><View style={{ height: TALL_BODY }}><Text>showcase.stickySectionCard.body</Text></View></StickySectionCard>
  </View>
  );
};
