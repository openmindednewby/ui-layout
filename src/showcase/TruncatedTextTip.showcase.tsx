import React from 'react';

import { StyleSheet, View } from 'react-native';

import { CopyableId } from '../CopyableId/CopyableId';
import { TruncatedText } from '../TruncatedText/TruncatedText';

const NARROW_WIDTH = 220;
const GAP = 16;
const LONG_URL = 'https://example.com/news/2026/12/a-long-article-slug-that-cannot-fit-in-a-narrow-cell';
const LONG_ID = '3f2a9c81-7b4e-4a10-9c3d-88f0a1b2d4e7';

const styles = StyleSheet.create({
  column: { width: NARROW_WIDTH, gap: GAP },
});

/** Showcase story: a cut url and a cut id show the full value in the shared tip on hover or focus, never a browser title. */
export const TruncatedTextTipShowcase = (): React.ReactElement => (
  <View style={styles.column}>
    <TruncatedText
      value={LONG_URL}
      isUrl
      testID="showcase-truncated-tip-url"
      accessibilityLabel={LONG_URL}
      accessibilityHint={LONG_URL}
    />
    <CopyableId value={LONG_ID} testID="showcase-truncated-tip-id" />
  </View>
);
