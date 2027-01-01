import React from 'react';

import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { cornerStyle, UiText as Text, useUi } from '@dloizides/ui-feedback';
import { CONTROL_GAP_PX, CONTROL_HEIGHT_PX, CONTROL_ROW_PADDING_PX, CONTROL_ROW_PADDING_X_PX } from '@dloizides/design-tokens';

import { useFlowRowStyles } from './flowRowLook';
import { useSideAlign } from './sideAlign';

const EDGE_PX = 4;
const RADIUS = 8;
const ROW_GAP = 4;
const COL_GAP = 8;
const INNER_GAP = 6;
const MAIN_BASIS = 200;
const TITLE_FONT = 14;
const SMALL_FONT = 12;
const HEAD_HIT_PAD = CONTROL_GAP_PX / 2;

const styles = StyleSheet.create({
  row: { alignItems: 'center', borderLeftWidth: EDGE_PX, borderRadius: RADIUS, borderWidth: 1, columnGap: COL_GAP, flexDirection: 'row', flexWrap: 'wrap', flexGrow: 1, minWidth: 0, paddingHorizontal: CONTROL_ROW_PADDING_X_PX, paddingVertical: CONTROL_ROW_PADDING_PX, rowGap: ROW_GAP },
  main: { flexBasis: MAIN_BASIS, flexGrow: 1, flexShrink: 1, minWidth: 0 },
  head: { alignContent: 'center', alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: INNER_GAP, minHeight: CONTROL_HEIGHT_PX },
  headHit: { marginVertical: -HEAD_HIT_PAD, paddingVertical: HEAD_HIT_PAD },
  title: { fontSize: TITLE_FONT, fontWeight: '700' },
  small: { flexShrink: 1, fontSize: SMALL_FONT, minWidth: 0 },
  actions: { alignItems: 'center', flexBasis: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: CONTROL_GAP_PX, maxWidth: '100%', minWidth: 0 },
  inlineActions: { flexBasis: 'auto', justifyContent: 'flex-end', marginLeft: 'auto' },
  sideRow: { flexWrap: 'nowrap' },
  sideActions: { alignSelf: 'center', flexBasis: 'auto', flexShrink: 0, justifyContent: 'flex-end', marginLeft: 'auto', maxWidth: '50%' },
});

export interface FlowCheckRowColors {
  surface: string;
  border: string;
  edge: string;
  text: string;
  muted: string;
  tint?: string;
}

export interface FlowCheckRowProps {
  title: string;
  status: React.ReactNode;
  colors: FlowCheckRowColors;
  testID: string;
  reason?: string;
  meta?: string;
  actions?: React.ReactNode;
  waiting?: boolean;
  inline?: boolean;
  /** Side: title, pills, reason and meta stack left; the actions sit right, centred, and once they wrap the text lines up with their first line. */
  side?: boolean;
  onPress?: () => void;
  accessibilityHint?: string;
}

/** One flow chart row: status edge, a text column (name, pills, reason, side meta) that is one button with `onPress`, a wrapping reason and meta, and the actions in their own row, or at the right of the same line when `inline` and they fit. */
type RowBoxProps = { rowStyle: StyleProp<ViewStyle>; testID: string; onPress?: () => void; children: React.ReactNode };

const RowBox = ({ rowStyle, testID, onPress, children }: RowBoxProps): React.ReactElement => (onPress === undefined
  ? <View style={rowStyle} testID={testID}>{children}</View>
  : <Pressable accessible={false} focusable={false} style={rowStyle} testID={testID} onPress={onPress}>{children}</Pressable>);

export const FlowCheckRow = ({ title, status, colors, testID, reason, meta, actions, waiting = false, inline = false, side = false, onPress, accessibilityHint }: FlowCheckRowProps): React.ReactElement => {
  const { theme } = useUi();
  const look = useFlowRowStyles(onPress !== undefined);
  const align = useSideAlign();
  const sideAlign = side ? align.style : null;
  const onMainLayout = side ? align.onMainLayout : undefined;
  const titleText = <Text style={[styles.title, { color: colors.text }]}>{title}</Text>;
  const head = look.statusFirst ? <>{status}{titleText}</> : <>{titleText}{status}</>;
  const headBox = <View style={[styles.head, onPress === undefined ? null : styles.headHit, look.head]} testID={`${testID}-head`}>{head}</View>;
  const metaText = meta === undefined ? null : <Text style={[styles.small, look.small, { color: colors.muted }]} testID={`${testID}-meta`}>{meta}</Text>;
  const mainParts = <>{headBox}{reason === undefined ? null : <Text style={[styles.small, look.small, { color: colors.muted }]} testID={`${testID}-reason`}>{reason}</Text>}{side ? metaText : null}</>;
  const actionStyle = side ? styles.sideActions : inline ? styles.inlineActions : null;
  const fill = waiting && colors.tint !== undefined ? colors.tint : colors.surface;
  const rowStyle = [styles.row, side ? styles.sideRow : null, { backgroundColor: fill, borderColor: waiting ? colors.edge : colors.border, borderLeftColor: colors.edge }, cornerStyle(theme, 'row'), look.row];
  const mainStyle = [styles.main, look.main, sideAlign];
  return (
    <RowBox rowStyle={rowStyle} testID={testID} onPress={onPress}>
      {onPress === undefined
        ? <View style={mainStyle} testID={`${testID}-main`} onLayout={onMainLayout}>{mainParts}</View>
        : <Pressable accessibilityHint={accessibilityHint} accessibilityLabel={title} accessibilityRole="button" style={mainStyle} testID={`${testID}-main`} onLayout={onMainLayout} onPress={onPress}>{mainParts}</Pressable>}
      {side ? null : metaText}
      {actions === undefined ? null : <View style={[styles.actions, actionStyle, sideAlign]} testID={`${testID}-actions`} onLayout={side ? align.onActionsLayout : undefined}>{actions}</View>}
    </RowBox>
  );
};
