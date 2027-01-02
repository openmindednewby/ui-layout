import React from 'react';
import type { ReactNode, RefObject } from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { useMoreBelow } from './useMoreBelow';

const SCROLL_THROTTLE_MS = 16;
const FADE_STEP_HEIGHT = 8;
const FADE_STEP_OPACITIES = [0.35, 0.65, 0.9] as const;
const HINT_ROW_HEIGHT = 20;
const HINT_ARROW_SIZE = 16;
const HINT_ARROW = '▾';

const styles = StyleSheet.create({
  hint: { bottom: 0, left: 0, pointerEvents: 'none', position: 'absolute', right: 0 },
  fadeStep: { height: FADE_STEP_HEIGHT },
  iconRow: { alignItems: 'center', height: HINT_ROW_HEIGHT, justifyContent: 'center' },
  arrow: { fontSize: HINT_ARROW_SIZE, lineHeight: HINT_ROW_HEIGHT },
});

export interface MenuScrollAreaProps {
  testID: string;
  listRef: RefObject<ScrollView | null>;
  maxHeight: number;
  children: ReactNode;
}

/** The menu's scrolling rows, with a fade and a down arrow over the bottom edge while more rows follow. */
export const MenuScrollArea = ({ testID, listRef, maxHeight, children }: MenuScrollAreaProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const more = useMoreBelow();
  const surface = { backgroundColor: colors.surface };

  return (
    <>
      <ScrollView
        ref={listRef}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={SCROLL_THROTTLE_MS}
        style={{ maxHeight }}
        testID={`${testID}-menu-list`}
        onContentSizeChange={more.onContentSizeChange}
        onLayout={more.onLayout}
        onScroll={more.onScroll}
      >
        {children}
      </ScrollView>
      {more.visible ? (
        <View aria-hidden style={styles.hint} testID={`${testID}-menu-more`}>
          {FADE_STEP_OPACITIES.map((opacity) => <View key={opacity} style={[styles.fadeStep, surface, { opacity }]} />)}
          <View style={[styles.iconRow, surface]}>
            <Text style={[styles.arrow, { color: colors.text }]}>{HINT_ARROW}</Text>
          </View>
        </View>
      ) : null}
    </>
  );
};

export default MenuScrollArea;
