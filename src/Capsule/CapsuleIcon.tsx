import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { CapsuleTone } from './CapsuleTone';

const ICON_BOX = 10;
const DOT = 6;

const GLYPH: Record<CapsuleTone, string | null> = {
  [CapsuleTone.Neutral]: null,
  [CapsuleTone.Good]: '✓',
  [CapsuleTone.Bad]: '✕',
  [CapsuleTone.Warn]: '◷',
  [CapsuleTone.Info]: null,
};
const TICK = '✓';

const styles = StyleSheet.create({
  box: { alignItems: 'center', height: ICON_BOX, justifyContent: 'center', width: ICON_BOX },
  glyph: { fontSize: ICON_BOX, fontWeight: '700', lineHeight: ICON_BOX },
  dot: { borderRadius: DOT, height: DOT, width: DOT },
});

/** Props of the 10x10 tone icon drawn before a capsule label. */
export interface CapsuleIconProps {
  tone: CapsuleTone;
  selected: boolean;
  color: string;
  testID: string;
}

/** The tone icon: tick, cross, clock or a filled dot; selected always shows the tick; neutral draws nothing. */
export const CapsuleIcon = ({ tone, selected, color, testID }: CapsuleIconProps): React.ReactElement | null => {
  const glyph = selected ? TICK : GLYPH[tone];
  if (glyph !== null) return <Text accessible={false} style={[styles.glyph, { color }]} testID={testID}>{glyph}</Text>;
  if (tone !== CapsuleTone.Info) return null;
  return (
    <View accessible={false} style={styles.box} testID={testID}>
      <View style={[styles.dot, { backgroundColor: color }]} testID={`${testID}-dot`} />
    </View>
  );
};
