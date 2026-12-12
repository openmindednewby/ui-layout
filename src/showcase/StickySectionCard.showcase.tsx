import React from 'react';
import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { StickySectionCard } from '../StickySectionCard/StickySectionCard';

const COLUMN = 390;
const TALL_BODY = 480;

/** Showcase story: two stacked section cards on a token ground; each label band sticks to the top while its card scrolls. */
export const StickySectionCardShowcase = (): React.ReactElement => {
  const ground = useUi().theme.colors.background;
  return (
  <View style={{ gap: 16, width: COLUMN }}>
    <StickySectionCard ground={ground} label="showcase.stickySectionCard.first" testID="sticky-section-story-1"><View style={{ height: TALL_BODY }}><Text>showcase.stickySectionCard.body</Text></View></StickySectionCard>
    <StickySectionCard ground={ground} label="showcase.stickySectionCard.second" status={<Text>showcase.stickySectionCard.status</Text>} testID="sticky-section-story-2"><View style={{ height: TALL_BODY }}><Text>showcase.stickySectionCard.body</Text></View></StickySectionCard>
  </View>
  );
};
