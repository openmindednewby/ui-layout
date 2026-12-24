import React from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';
import { ChipSize } from './ChipSize';
import type { UnderlineTab } from './underlineTabTypes';

const UNDERLINE = 3;
const PAD_H = 12;
const CHIP_PAD_H = 16;
const GAP = 6;
const FONT_SIZE = 14;
const COUNT_FONT = 12;
const COUNT_MIN = 22;
const COUNT_PAD = 6;
const PILL = 999;
const COMPACT_PILL_HEIGHT = 32;
const COMPACT_PAD_H = 10;
const COMPACT_FONT = 12;

const styles = StyleSheet.create({
  chip: { alignItems: 'center', borderRadius: PILL, borderWidth: 1, flexDirection: 'row', gap: GAP, justifyContent: 'center', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, paddingHorizontal: CHIP_PAD_H },
  chipCount: { fontSize: FONT_SIZE, fontWeight: '700' },
  chipHit: { alignItems: 'center', justifyContent: 'center', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX },
  compactCount: { fontSize: COMPACT_FONT, fontWeight: '700' },
  compactLabel: { fontSize: COMPACT_FONT, fontWeight: '600' },
  compactPill: { alignItems: 'center', borderRadius: PILL, borderWidth: 1, flexDirection: 'row', gap: GAP, height: COMPACT_PILL_HEIGHT, justifyContent: 'center', paddingHorizontal: COMPACT_PAD_H },
  count: { borderRadius: PILL, fontSize: COUNT_FONT, fontWeight: '700', minWidth: COUNT_MIN, paddingHorizontal: COUNT_PAD, textAlign: 'center' },
  labelLight: { fontSize: 13, fontWeight: '400' },
  label: { fontSize: FONT_SIZE, fontWeight: '600' },
  tabLight: { borderBottomWidth: 2 },
  tab: { alignItems: 'center', borderBottomWidth: UNDERLINE, flexDirection: 'row', gap: GAP, justifyContent: 'center', minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, paddingHorizontal: PAD_H },
});

export interface TabItemProps {
  tab: UnderlineTab;
  selected: boolean;
  onChange: (key: string) => void;
  activeText?: string;
}

interface TabPressableProps extends Omit<TabItemProps, 'activeText'> {
  style: React.ComponentProps<typeof Pressable>['style'];
  children: React.ReactNode;
}

const TabPressable = ({ tab, selected, onChange, style, children }: TabPressableProps): React.ReactElement => (
  <Pressable
    accessibilityHint={tab.accessibilityHint}
    accessibilityLabel={tab.label}
    accessibilityRole="tab"
    accessibilityState={{ selected }}
    aria-selected={selected}
    style={style}
    testID={tab.testID}
    onPress={() => onChange(tab.key)}
  >
    {children}
  </Pressable>
);

/** One tab of the underline strip: the selected tab carries the underline colour; `light` = 13 px regular, 2 px line. */
export const UnderlineTabItem = ({ underline, activeText, light = false, ...item }: TabItemProps & { underline: string | undefined; light?: boolean }): React.ReactElement => {
  const { theme } = useUi();
  const selectedInk = activeText ?? theme.colors.text;
  return (
    <TabPressable {...item} style={[styles.tab, light ? styles.tabLight : null, { borderBottomColor: item.selected ? underline : 'transparent' }]}>
      {item.tab.icon ?? null}
      <Text style={[styles.label, light ? styles.labelLight : null, { color: item.selected ? selectedInk : theme.colors.textSecondary }]}>{item.tab.label}</Text>
      {item.tab.count === undefined ? null : <Text style={[styles.count, { backgroundColor: theme.colors.border, color: theme.colors.text }]}>{String(item.tab.count)}</Text>}
    </TabPressable>
  );
};

/** One pill chip of the jump row: selected = filled (`activeFill`, default the text colour), others = 1 px outline; `size` Compact draws a 32 px pill (testID `<tab testID>-pill`) inside the 44 px hit box. */
export const ChipTabItem = ({ activeFill, activeText, size = ChipSize.Regular, ...item }: TabItemProps & { activeFill?: string; size?: ChipSize }): React.ReactElement => {
  const { theme } = useUi();
  const selectedFill = activeFill ?? theme.colors.text;
  const look = { backgroundColor: item.selected ? selectedFill : 'transparent', borderColor: item.selected ? selectedFill : theme.colors.border };
  const ink = item.selected ? (activeText ?? theme.colors.background) : theme.colors.text;
  const compact = size === ChipSize.Compact;
  const content = (
    <>
      <Text style={[compact ? styles.compactLabel : styles.label, { color: ink }]}>{item.tab.label}</Text>
      {item.tab.count === undefined ? null : <Text style={[compact ? styles.compactCount : styles.chipCount, { color: ink }]}>{String(item.tab.count)}</Text>}
    </>
  );
  if (!compact) return <TabPressable {...item} style={[styles.chip, look]}>{content}</TabPressable>;
  return (
    <TabPressable {...item} style={styles.chipHit}>
      <View style={[styles.compactPill, look]} testID={item.tab.testID === undefined ? undefined : `${item.tab.testID}-pill`}>{content}</View>
    </TabPressable>
  );
};
