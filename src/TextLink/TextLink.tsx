import React from 'react';

import { Pressable, StyleSheet } from 'react-native';

import { AA_NORMAL_TEXT_RATIO, UI_DEEP_STEP, UI_MAIN_STEP, isHexColor, meetsContrast } from '@dloizides/design-tokens';
import { useUi } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';

const FONT = 13;

const styles = StyleSheet.create({
  box: { alignItems: 'center', alignSelf: 'flex-start', flexDirection: 'row', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX },
  text: { fontSize: FONT, fontWeight: '600' },
});

/** The accent ink for a text link: the deep then main primary step that reads on the surface, else the body text colour. */
export function linkInkOf(theme: UiTheme): string {
  const primary: Record<string, string | undefined> = theme.palette.primary;
  const surface = theme.colors.surface;
  const inks = [primary[UI_DEEP_STEP], primary[UI_MAIN_STEP]];
  return inks.find((ink): ink is string => ink !== undefined && isHexColor(ink) && isHexColor(surface) && meetsContrast(ink, surface, AA_NORMAL_TEXT_RATIO)) ?? theme.colors.text;
}

export interface TextLinkProps {
  label: string;
  onPress: () => void;
  accessibilityHint: string;
  testID: string;
}

/** A plain accent text link (no border, no fill) with a 44 px hit box. */
export const TextLink = ({ label, onPress, accessibilityHint, testID }: TextLinkProps): React.ReactElement => {
  const { theme } = useUi();
  return (
    <Pressable accessibilityHint={accessibilityHint} accessibilityLabel={label} accessibilityRole="link" style={styles.box} testID={testID} onPress={onPress}>
      <Text numberOfLines={1} style={[styles.text, { color: linkInkOf(theme) }]}>{label}</Text>
    </Pressable>
  );
};
