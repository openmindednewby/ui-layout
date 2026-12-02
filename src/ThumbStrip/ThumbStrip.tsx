import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useIsWideViewport } from '../hooks/useIsWideViewport';
import { ThumbnailSlot } from '../ThumbnailSlot/ThumbnailSlot';
import type { ThumbnailSlotColors, ThumbnailSlotImage } from '../ThumbnailSlot/ThumbnailSlot';

const PHONE_THUMB = 96;
const WIDE_THUMB = 140;
const GAP = 8;

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

export interface ThumbStripItem {
  key: string;
  /** Short placeholder text shown when the item has no image. */
  mark: string;
  caption: string;
  image?: ThumbnailSlotImage;
}

export interface ThumbStripProps {
  items: readonly ThumbStripItem[];
  testID: string;
  /** Thumb width over height for every item; default 1 (square). */
  aspectRatio?: number;
  colors?: ThumbnailSlotColors;
}

/** The fixed thumb width: 96 px on a phone (three per row at 360), 140 px on a wide screen. */
export function thumbSizeAt(wide: boolean): number {
  return wide ? WIDE_THUMB : PHONE_THUMB;
}

/** A wrapping row of fixed-size thumbnails with one aspect ratio; an item without an image shows its mark as placeholder. */
export const ThumbStrip = ({ items, testID, aspectRatio, colors }: ThumbStripProps): React.ReactElement => {
  const size = thumbSizeAt(useIsWideViewport());
  return (
    <View style={styles.strip} testID={testID}>
      {items.map((item) => (
        <ThumbnailSlot key={item.key} aspectRatio={aspectRatio} caption={item.caption} colors={colors} image={item.image} mark={item.mark} size={size} testID={`${testID}-${item.key}`} />
      ))}
    </View>
  );
};
