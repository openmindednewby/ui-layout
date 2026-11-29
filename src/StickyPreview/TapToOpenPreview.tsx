import React, { useState } from 'react';

import { type LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { LAYOUT_TEST_IDS, MIN_TARGET_PX } from '../constants';
import { INITIAL_RESERVE, reserveAfterLayout, shouldReserve } from './compactReserve';
import { StickyPreview } from './StickyPreview';

const TOGGLE_PADDING = 12;
const TOGGLE_MAX_SHARE = '50%';

const styles = StyleSheet.create({
  frame: { position: 'relative' },
  toggle: { position: 'absolute', top: 0, right: 0, maxWidth: TOGGLE_MAX_SHARE, minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, justifyContent: 'center', alignItems: 'center', paddingHorizontal: TOGGLE_PADDING },
});

export interface TapToOpenLabels {
  openLabel: string;
  openHint: string;
  closeLabel: string;
  closeHint: string;
}

export interface TapToOpenPreviewProps {
  full: React.ReactNode;
  compact: React.ReactNode;
  labels: TapToOpenLabels;
  topOffset?: number;
  accessibilityLabel: string;
  accessibilityHint?: string;
  testID?: string;
}

interface ToggleRowProps {
  reserveToggle: boolean;
  label: string;
  hint: string;
  testID: string;
  onPress: () => void;
  children: React.ReactNode;
}

const ToggleRow = ({ reserveToggle, label, hint, testID, onPress, children }: ToggleRowProps): React.ReactElement => {
  const { theme } = useUi();
  const [toggleWidth, setToggleWidth] = useState(MIN_TARGET_PX);
  const [reserve, setReserve] = useState(INITIAL_RESERVE);
  const reserving = reserveToggle && shouldReserve(reserve);
  const onToggleLayout = (event: LayoutChangeEvent): void => { setToggleWidth(Math.max(MIN_TARGET_PX, event.nativeEvent.layout.width)); };
  const onContentLayout = (event: LayoutChangeEvent): void => {
    const { width, height } = event.nativeEvent.layout;
    setReserve((state) => reserveAfterLayout(state, { width, height }, reserving));
  };
  return (
    <View style={styles.frame}>
      <View style={{ paddingEnd: reserving ? toggleWidth : 0 }} testID={`${testID}-content`} onLayout={reserveToggle ? onContentLayout : undefined}>{children}</View>
      <Pressable accessibilityHint={hint} accessibilityLabel={label} accessibilityRole="button" style={styles.toggle} testID={testID} onLayout={onToggleLayout} onPress={onPress}>
        <Text style={{ color: theme.colors.text }}>{label}</Text>
      </Pressable>
    </View>
  );
};

/** A StickyPreview that rests compact and opens to its full slot only when the user taps Open. */
export const TapToOpenPreview = ({
  full,
  compact,
  labels,
  testID = LAYOUT_TEST_IDS.stickyPreview,
  ...rest
}: TapToOpenPreviewProps): React.ReactElement => {
  const [opened, setOpened] = useState(false);
  return (
    <StickyPreview
      {...rest}
      autoCompact={false}
      compact={
        <ToggleRow reserveToggle hint={labels.openHint} label={labels.openLabel} testID={`${testID}-open`} onPress={() => { setOpened(true); }}>
          {compact}
        </ToggleRow>
      }
      forceCompact={!opened}
      full={
        <ToggleRow hint={labels.closeHint} reserveToggle={false} label={labels.closeLabel} testID={`${testID}-close`} onPress={() => { setOpened(false); }}>
          {full}
        </ToggleRow>
      }
      testID={testID}
      onSpaceShort={() => { setOpened(false); }}
    />
  );
};

export default TapToOpenPreview;
