import React from 'react';

import { Image, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import type { UiTheme } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const SIZE = 72;
const RADIUS = 6;

const styles = StyleSheet.create({
  box: { alignItems: 'center', borderRadius: RADIUS, borderStyle: 'dashed', borderWidth: 1, height: SIZE, justifyContent: 'center', overflow: 'hidden', width: SIZE },
  caption: { fontSize: 12 },
  filled: { borderStyle: 'solid' },
  image: { height: '100%', width: '100%' },
  mark: { fontSize: 11, fontWeight: '600' },
  root: { gap: 4, width: SIZE },
});

export interface ThumbnailSlotColors {
  border: string;
  fill: string;
  text: string;
  caption: string;
}

export interface ThumbnailSlotImage {
  uri: string;
  accessibilityLabel: string;
}

export interface ThumbnailSlotProps {
  mark: string;
  caption: string;
  testID: string;
  colors?: ThumbnailSlotColors;
  image?: ThumbnailSlotImage;
  /** Frame width in px; default 72. */
  size?: number;
  /** Frame width over height; default 1 (square). */
  aspectRatio?: number;
}

/** The slot colours: the given ones, else the theme's border, background and text colours. */
export function thumbnailColorsOf(theme: UiTheme, colors?: ThumbnailSlotColors): ThumbnailSlotColors {
  return colors ?? { border: theme.colors.border, fill: theme.colors.background, text: theme.colors.text, caption: theme.colors.textSecondary };
}

/** A labelled thumbnail frame showing the image when given, else a short mark as placeholder. */
export const ThumbnailSlot = ({ mark, caption, testID, colors, image, size = SIZE, aspectRatio = 1 }: ThumbnailSlotProps): React.ReactElement => {
  const paint = thumbnailColorsOf(useUi().theme, colors);
  return (
    <View style={[styles.root, { width: size }]} testID={testID}>
      <View style={[styles.box, image ? styles.filled : null, { backgroundColor: paint.fill, borderColor: paint.border, height: Math.round(size / aspectRatio), width: size }]} testID={`${testID}-box`}>
        {image ? (
          <Image accessibilityLabel={image.accessibilityLabel} accessibilityRole="image" resizeMode="cover" source={{ uri: image.uri }} style={styles.image} testID={`${testID}-image`} />
        ) : (
          <Text style={[styles.mark, { color: paint.text }]}>{mark}</Text>
        )}
      </View>
      <Text numberOfLines={2} style={[styles.caption, { color: paint.caption }]}>{caption}</Text>
    </View>
  );
};
