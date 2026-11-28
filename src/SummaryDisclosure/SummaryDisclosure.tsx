import React, { useState } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

const MIN_HIT = 44;
const LINK_STEP = '600';

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600' },
  root: { gap: 8 },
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
  children: React.ReactNode;
}

/** The summary always shown and the rest behind one Show all / Show fewer toggle (`${testID}-toggle`); the rest stays one tap away; `open` makes it controlled. */
export const SummaryDisclosure = ({ summary, showAllLabel, showFewerLabel, toggleHint, defaultOpen = false, open, onOpenChange, testID, children }: SummaryDisclosureProps): React.ReactElement => {
  const { theme } = useUi();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const shown = open ?? ownOpen;
  const label = shown ? showFewerLabel : showAllLabel;
  const toggle = (): void => {
    if (open === undefined) setOwnOpen(!shown);
    onOpenChange?.(!shown);
  };
  return (
    <View style={styles.root} testID={testID}>
      {summary}
      <Pressable accessibilityHint={toggleHint} accessibilityLabel={label} accessibilityRole="button" accessibilityState={{ expanded: shown }} style={styles.toggle} testID={`${testID}-toggle`} onPress={toggle}>
        <Text style={[styles.label, { color: theme.palette.primary[LINK_STEP] ?? theme.colors.text }]}>{label}</Text>
      </Pressable>
      {shown ? <View testID={`${testID}-body`}>{children}</View> : null}
    </View>
  );
};

export default SummaryDisclosure;
