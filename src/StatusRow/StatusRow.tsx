import React from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';
import { useInteractionWash } from '@dloizides/ui-motion';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';
import { keepCodesWhole } from '../ListRow/utils/keepCodesWhole';
import { TITLE_LINE, TITLE_WRAP, TRAILING_END } from '../ListRow/utils/titleWrap';

const TITLE_FONT = 15;
const META_FONT = 14;
const META_LINE = 20;
const PAD_H = 16;
const PAD_V = 12;
const GAP = 4;
const SIDE_GAP = 12;
const ACTION_GAP = 8;

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: SIDE_GAP, paddingHorizontal: PAD_H, paddingVertical: PAD_V },
  column: { flex: 1, gap: GAP, minWidth: 0 },
  text: { gap: GAP, minWidth: 0 },
  press: { justifyContent: 'center', minHeight: MIN_TARGET_PX },
  line: { alignItems: 'flex-start', flexDirection: 'row', gap: SIDE_GAP },
  strong: { fontSize: TITLE_FONT, fontWeight: '600' },
  meta: { fontSize: META_FONT, lineHeight: META_LINE },
  badge: { alignItems: 'flex-start', paddingTop: 2 },
  end: { flexShrink: 0, ...TRAILING_END },
  actions: { flexDirection: 'row', flexShrink: 0, flexWrap: 'wrap', gap: ACTION_GAP },
  below: { flexShrink: 1, paddingTop: GAP },
});

export interface StatusRowPress {
  onPress: () => void;
  label: string;
  hint: string;
}

export interface StatusRowProps {
  title: string;
  /** At the right end of the title line, such as an amount or a badge. */
  end?: React.ReactNode;
  /** Under the title: a text, or nodes that each take a line of their own. */
  meta?: React.ReactNode;
  badge?: React.ReactNode;
  error?: React.ReactNode;
  /** Buttons of the row, at its side, or under its text with `actionsBelow`. */
  actions?: React.ReactNode;
  actionsBelow?: boolean;
  /** The line above the row; off for the first row of a card. */
  divider?: boolean;
  /** Makes the text one button; the actions and the error stay outside it. */
  press?: StatusRowPress;
  testID: string;
}

type RowTextProps = Pick<StatusRowProps, 'title' | 'end' | 'meta' | 'badge' | 'testID'>;

const RowText = ({ title, end, meta, badge, testID }: RowTextProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <>
      <View style={[styles.line, TITLE_LINE]}>
        <Text style={[styles.strong, { color: colors.text }, TITLE_WRAP]}>{keepCodesWhole(title)}</Text>
        {end === undefined ? null : <View style={styles.end} testID={`${testID}-end`}>{typeof end === 'string' ? <Text style={[styles.strong, { color: colors.text }]}>{end}</Text> : end}</View>}
      </View>
      {typeof meta === 'string' ? <Text style={[styles.meta, { color: colors.textSecondary }]}>{keepCodesWhole(meta)}</Text> : meta}
      {badge === undefined ? null : <View style={styles.badge}>{badge}</View>}
    </>
  );
};

const PressableText = ({ press, ...text }: RowTextProps & { press: StatusRowPress }): React.ReactElement => {
  const wash = useInteractionWash({ tint: useUi().theme.palette.primary['500'] });
  return (
    <Pressable
      accessibilityHint={press.hint}
      accessibilityLabel={press.label}
      accessibilityRole="button"
      style={[styles.text, styles.press]}
      testID={`${text.testID}-press`}
      onHoverIn={wash.onHoverIn}
      onHoverOut={wash.onHoverOut}
      onPress={press.onPress}
      onPressIn={wash.onPressIn}
      onPressOut={wash.onPressOut}
    >
      {wash.layer}
      <RowText {...text} />
    </Pressable>
  );
};

/** One of several divided rows in a card: a title with an amount or badge at its end, then meta, badge and error, with optional actions and press. */
export const StatusRow = ({ title, end, meta, badge, error, actions, actionsBelow = false, divider = true, press, testID }: StatusRowProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const text = { title, end, meta, badge, testID };
  const buttons = actions === undefined ? null : <View style={[styles.actions, actionsBelow ? styles.below : null]} testID={`${testID}-actions`}>{actions}</View>;
  return (
    <View style={[styles.row, { borderTopColor: colors.border, borderTopWidth: divider ? 1 : 0 }]} tabIndex={-1} testID={testID}>
      <View style={styles.column}>
        {press === undefined ? <View style={styles.text}><RowText {...text} /></View> : <PressableText press={press} {...text} />}
        {actionsBelow ? buttons : null}
        {error}
      </View>
      {actionsBelow ? null : buttons}
    </View>
  );
};
