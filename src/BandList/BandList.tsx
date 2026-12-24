import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const TEXT_SIZE = 13;
const TEXT_LINE = 18;
const NOTE_SIZE = 12;
const NOTE_LINE = 16;
const ROW_MIN = 22;
const DOT = 8;
const VALUE_WIDTH = 48;
const SHARE_WIDTH = 40;

const styles = StyleSheet.create({
  box: { gap: 4, minWidth: 0 },
  title: { fontSize: TEXT_SIZE, fontWeight: '600', lineHeight: TEXT_LINE },
  row: { alignItems: 'center', flexDirection: 'row', gap: 8, minHeight: ROW_MIN },
  divided: { borderTopWidth: StyleSheet.hairlineWidth },
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  label: { flex: 1, fontSize: TEXT_SIZE, lineHeight: TEXT_LINE, minWidth: 0 },
  number: { fontSize: TEXT_SIZE, fontVariant: ['tabular-nums'], lineHeight: TEXT_LINE, textAlign: 'right' },
  value: { width: VALUE_WIDTH },
  share: { width: SHARE_WIDTH },
  note: { fontSize: NOTE_SIZE, lineHeight: NOTE_LINE, marginTop: 4 },
});

/** One band: pre-localized label, formatted value, optional share and its swatch colour. */
export interface BandListItem {
  key: string;
  label: string;
  value: string;
  share?: string;
  color: string;
}

export interface BandListProps {
  items: readonly BandListItem[];
  title?: string;
  note?: string;
  testID: string;
}

/** A key of bands: swatch, label, value and share per row, with an optional title and a closing note. */
export const BandList = ({ items, title, note, testID }: BandListProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const muted = { color: colors.textSecondary };
  const ink = { color: colors.text };
  return (
    <View style={styles.box} testID={testID}>
      {title !== undefined && <Text accessibilityRole="header" style={[styles.title, ink]}>{title}</Text>}
      {items.map((item, index) => (
        <View key={item.key} style={[styles.row, index > 0 && styles.divided, { borderColor: colors.border }]} testID={`${testID}-${item.key}`}>
          <View style={[styles.dot, { backgroundColor: item.color }]} testID={`${testID}-${item.key}-swatch`} />
          <Text style={[styles.label, ink]}>{item.label}</Text>
          <Text style={[styles.number, styles.value, ink]} testID={`${testID}-${item.key}-value`}>{item.value}</Text>
          {item.share !== undefined && <Text style={[styles.number, styles.share, muted]} testID={`${testID}-${item.key}-share`}>{item.share}</Text>}
        </View>
      ))}
      {note !== undefined && <Text style={[styles.note, muted]}>{note}</Text>}
    </View>
  );
};

export default BandList;
