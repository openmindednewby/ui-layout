import React from 'react';

import { StyleSheet, View } from 'react-native';

const BAND_OPACITIES = [0.15, 0.4, 0.65, 0.9] as const;
const BAND_WIDTH = 8;

const styles = StyleSheet.create({
  fade: { bottom: 0, flexDirection: 'row', position: 'absolute', top: 0, width: BAND_OPACITIES.length * BAND_WIDTH },
  start: { flexDirection: 'row-reverse', left: 0 },
  end: { right: 0 },
  band: { width: BAND_WIDTH },
});

export interface StripEdgeFadeProps {
  edge: 'start' | 'end';
  color: string;
  testID: string;
}

/** Decorative fade over one edge of a horizontal strip, telling the eye more content sits beyond it. */
export const StripEdgeFade = ({ edge, color, testID }: StripEdgeFadeProps): React.ReactElement => (
  <View aria-hidden importantForAccessibility="no-hide-descendants" pointerEvents="none" style={[styles.fade, edge === 'start' ? styles.start : styles.end]} testID={testID}>
    {BAND_OPACITIES.map((opacity) => <View key={opacity} style={[styles.band, { backgroundColor: color, opacity }]} />)}
  </View>
);
