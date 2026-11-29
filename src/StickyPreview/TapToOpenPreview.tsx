import React, { useState } from 'react';

import { type LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from 'react-native';

import { LAYOUT_TEST_IDS, MIN_TARGET_PX } from '../constants';
import { INITIAL_RESERVE, reserveAfterLayout, shouldReserve } from './compactReserve';
import { StickyPreview } from './StickyPreview';
import { TapToggle } from './TapToggle';
import { resolveToggleLook, type TapToggleStyle, ToggleLook } from './TapToggleStyle';

const styles = StyleSheet.create({
  frame: { position: 'relative' },
});

export interface TapToOpenLabels {
  openLabel: string;
  openHint: string;
  closeLabel: string;
  closeHint: string;
  openShortLabel?: string;
  closeShortLabel?: string;
}

export interface TapToOpenPreviewProps {
  full: React.ReactNode;
  compact: React.ReactNode;
  labels: TapToOpenLabels;
  toggleStyle?: TapToggleStyle;
  topOffset?: number;
  accessibilityLabel: string;
  accessibilityHint?: string;
  testID?: string;
}

interface ToggleRowProps {
  reserveToggle: boolean;
  look: ToggleLook;
  text: string;
  label: string;
  hint: string;
  opens: boolean;
  testID: string;
  onPress: () => void;
  children: React.ReactNode;
}

const ToggleRow = ({ reserveToggle, look, children, ...toggle }: ToggleRowProps): React.ReactElement => {
  const [toggleWidth, setToggleWidth] = useState(MIN_TARGET_PX);
  const [reserve, setReserve] = useState(INITIAL_RESERVE);
  const floating = look !== ToggleLook.Row;
  const reserving = floating && reserveToggle && shouldReserve(reserve);
  const onToggleLayout = (event: LayoutChangeEvent): void => { setToggleWidth(Math.max(MIN_TARGET_PX, event.nativeEvent.layout.width)); };
  const onContentLayout = (event: LayoutChangeEvent): void => {
    const { width, height } = event.nativeEvent.layout;
    setReserve((state) => reserveAfterLayout(state, { width, height }, reserving));
  };
  return (
    <View style={styles.frame}>
      {floating ? null : <TapToggle look={look} {...toggle} />}
      <View style={{ paddingEnd: reserving ? toggleWidth : 0 }} testID={`${toggle.testID}-content`} onLayout={floating && reserveToggle ? onContentLayout : undefined}>{children}</View>
      {floating ? <TapToggle look={look} {...toggle} onLayout={onToggleLayout} /> : null}
    </View>
  );
};

/** A StickyPreview that rests compact and opens to its full slot only when the user taps Open. */
export const TapToOpenPreview = ({
  full,
  compact,
  labels,
  toggleStyle = 'icon',
  testID = LAYOUT_TEST_IDS.stickyPreview,
  ...rest
}: TapToOpenPreviewProps): React.ReactElement => {
  const [opened, setOpened] = useState(false);
  const look = resolveToggleLook(toggleStyle, useWindowDimensions().width);
  const short = toggleStyle === 'short';
  const openText = short ? labels.openShortLabel ?? labels.openLabel : labels.openLabel;
  const closeText = short ? labels.closeShortLabel ?? labels.closeLabel : labels.closeLabel;
  return (
    <StickyPreview
      {...rest}
      autoCompact={false}
      compact={
        <ToggleRow opens reserveToggle hint={labels.openHint} label={labels.openLabel} look={look} testID={`${testID}-open`} text={openText} onPress={() => { setOpened(true); }}>
          {compact}
        </ToggleRow>
      }
      forceCompact={!opened}
      full={
        <ToggleRow hint={labels.closeHint} label={labels.closeLabel} look={look} opens={false} reserveToggle={false} testID={`${testID}-close`} text={closeText} onPress={() => { setOpened(false); }}>
          {full}
        </ToggleRow>
      }
      testID={testID}
      onSpaceShort={() => { setOpened(false); }}
    />
  );
};

export default TapToOpenPreview;
