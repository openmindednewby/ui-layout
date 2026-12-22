import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { CapsuleIcon } from './CapsuleIcon';
import { resolveCapsulePaint } from './capsulePaint';
import { CapsuleSize } from './CapsuleSize';
import { CapsuleTone } from './CapsuleTone';

const RADIUS = 999;
const MD_FONT = 13;
const MD_MIN_HEIGHT = 28;
const MD_PADDING = 10;
const MD_GAP = 6;
const SM_FONT = 11;
const SM_MIN_HEIGHT = 22;
const SM_PADDING = 8;
const SM_GAP = 5;

const styles = StyleSheet.create({
  box: { alignItems: 'center', alignSelf: 'flex-start', borderRadius: RADIUS, borderWidth: 1, flexDirection: 'row', gap: MD_GAP, maxWidth: '100%', minHeight: MD_MIN_HEIGHT, paddingHorizontal: MD_PADDING },
  boxSm: { gap: SM_GAP, minHeight: SM_MIN_HEIGHT, paddingHorizontal: SM_PADDING },
  label: { flexShrink: 1, fontSize: MD_FONT },
  labelSm: { fontSize: SM_FONT },
});

/** Props of the shared status / choice capsule. */
export interface CapsuleProps {
  label: string;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
  tone?: CapsuleTone;
  selected?: boolean;
  size?: CapsuleSize;
  /** Replaces the tone glyph, e.g. for a test flask. */
  icon?: React.ReactNode;
}

/** A thin round capsule on DriftChip's box: neutral by default, a tone adds a 10% tint, tone ink and icon; selected adds an accent edge, tick and semibold. */
export const Capsule = ({ label, accessibilityLabel, accessibilityHint, testID, tone = CapsuleTone.Neutral, selected = false, size = CapsuleSize.Md, icon }: CapsuleProps): React.ReactElement => {
  const { theme } = useUi();
  const paint = resolveCapsulePaint(theme, tone, selected);
  const isSmall = size === CapsuleSize.Sm;
  return (
    <View accessibilityHint={accessibilityHint} accessibilityLabel={accessibilityLabel} accessibilityState={{ selected }} accessible aria-selected={selected} style={[styles.box, isSmall ? styles.boxSm : null, { backgroundColor: paint.backgroundColor, borderColor: paint.borderColor }]} testID={testID}>
      {icon ?? <CapsuleIcon color={paint.iconColor} selected={selected} testID={`${testID}-icon`} tone={tone} />}
      <Text style={[styles.label, isSmall ? styles.labelSm : null, { color: paint.color, fontWeight: paint.fontWeight }]} testID={`${testID}-label`}>{label}</Text>
    </View>
  );
};
