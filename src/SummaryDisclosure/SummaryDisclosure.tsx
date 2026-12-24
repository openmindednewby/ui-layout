import React, { useState } from 'react';

import { Pressable, StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

const MIN_HIT = 44;
const LINK_STEP = '600';

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600' },
  root: { gap: 8 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headSummary: { flex: 1, minWidth: 0 },
  toggle: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: MIN_HIT, minWidth: MIN_HIT },
});

export interface SummaryDisclosureProps {
  summary?: React.ReactNode;
  showAllLabel: string;
  showFewerLabel: string;
  toggleHint: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  testID: string;
  compact?: boolean;
  children: React.ReactNode;
}

/**
 * The summary always shown and the rest behind one Show all / Show fewer toggle (`${testID}-toggle`); `open` makes it controlled.
 * `compact` puts the summary and the toggle on one line (`${testID}-head`); keep that summary to one line of text.
 */
export const SummaryDisclosure = ({ summary, showAllLabel, showFewerLabel, toggleHint, defaultOpen = false, open, onOpenChange, testID, compact = false, children }: SummaryDisclosureProps): React.ReactElement => {
  const { theme } = useUi();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const shown = open ?? ownOpen;
  const label = shown ? showFewerLabel : showAllLabel;
  const toggle = (): void => {
    if (open === undefined) setOwnOpen(!shown);
    onOpenChange?.(!shown);
  };
  const toggleButton = (
    <Pressable accessibilityHint={toggleHint} accessibilityLabel={label} accessibilityRole="button" accessibilityState={{ expanded: shown }} style={styles.toggle} testID={`${testID}-toggle`} onPress={toggle}>
      <Text style={[styles.label, { color: theme.palette.primary[LINK_STEP] ?? theme.colors.text }]}>{label}</Text>
    </Pressable>
  );
  const head = compact ? (
    <View style={styles.head} testID={`${testID}-head`}>
      <View style={styles.headSummary}>{summary}</View>
      {toggleButton}
    </View>
  ) : (
    <>
      {summary}
      {toggleButton}
    </>
  );
  return (
    <View style={styles.root} testID={testID}>
      {head}
      {shown ? <View testID={`${testID}-body`}>{children}</View> : null}
    </View>
  );
};

export default SummaryDisclosure;
