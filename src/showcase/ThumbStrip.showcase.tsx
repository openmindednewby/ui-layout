import React from 'react';
import { View } from 'react-native';

import { ThumbStrip } from '../ThumbStrip/ThumbStrip';

const PHONE_COLUMN = 336;
const PORTRAIT = 0.75;
const SECTION_GAP = 24;
const ITEMS = ['front', 'back', 'selfie', 'proof', 'other'].map((key) => ({ key, mark: 'showcase.thumbStrip.mark', caption: `showcase.thumbStrip.${key}` }));

/** Showcase story: five thumbnails without images (placeholder marks) in a portrait ratio in a 336 px phone column (three per row), then at full width. */
export const ThumbStripShowcase = (): React.ReactElement => (
  <View style={{ gap: SECTION_GAP }}>
    <View style={{ width: PHONE_COLUMN }}><ThumbStrip aspectRatio={PORTRAIT} items={ITEMS} testID="thumb-strip-phone" /></View>
    <ThumbStrip items={ITEMS} testID="thumb-strip-wide" />
  </View>
);
