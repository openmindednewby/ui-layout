import React, { useMemo } from 'react';

import { StyleSheet, View } from 'react-native';

import { useA11y } from '@dloizides/a11y';
import { CHIP_SIZE } from '@dloizides/design-tokens';
import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { resolveToneColors } from '../StatusBadge/toneColors';

import { formatCount } from './formatCount';

const DEFAULT_MAX = 99;
const BADGE_PADDING_H = 6;

const styles = StyleSheet.create({
  badge: {
    minWidth: CHIP_SIZE.height,
    height: CHIP_SIZE.height,
    borderRadius: CHIP_SIZE.radius,
    paddingHorizontal: BADGE_PADDING_H,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  text: { fontSize: CHIP_SIZE.fontSize, lineHeight: CHIP_SIZE.lineHeight, fontWeight: '700' },
});

export interface CountBadgeProps {
  count: number;
  max?: number;
  tone?: BadgeTone;
  showZero?: boolean;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

/** A count pill (unread, open items) at the one chip height (`CHIP_SIZE`, 23 px, 12 px text); hidden at zero unless `showZero`. */
export const CountBadge = ({
  count,
  max = DEFAULT_MAX,
  tone = BadgeTone.Neutral,
  showZero = false,
  testID = LAYOUT_TEST_IDS.countBadge,
  accessibilityLabel,
  accessibilityHint,
}: CountBadgeProps): React.ReactElement | null => {
  const { theme, t } = useUi();
  const toned = useMemo(() => resolveToneColors(theme, tone), [theme, tone]);
  const badgeStyle = useMemo(() => [styles.badge, { backgroundColor: toned.backgroundColor }], [toned.backgroundColor]);
  const textStyle = useMemo(() => [styles.text, { color: toned.color }], [toned.color]);
  const text = formatCount(count, max);
  const { a11yProps, hintNode } = useA11y({ label: accessibilityLabel ?? t(LAYOUT_I18N.countBadgeLabel, text), hint: accessibilityHint, testID });
  const isHidden = text === '0' && !showZero;
  if (isHidden) return null;

  return (
    <View {...a11yProps} style={badgeStyle} testID={testID}>
      <Text style={textStyle}>{text}</Text>
      {hintNode}
    </View>
  );
};
