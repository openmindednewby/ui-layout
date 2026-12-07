import React, { useEffect, useMemo, useRef } from 'react';

import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import type { ViewStyle } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { AppText } from '../AppText/AppText';
import { TextKind } from '../AppText/TextKind';
import { LAYOUT_I18N, LAYOUT_TEST_IDS } from '../constants';
import { WEB_PLATFORM } from '../responsive';

const DEFAULT_WIDTH = 400;
const DEFAULT_TOP = 16;
const MIN_DOCK_HEIGHT = 320;
const DOCK_RADIUS = 12;
const STICKY_Z_INDEX = 5;

const styles = StyleSheet.create({
  row: { alignItems: 'flex-start', flexDirection: 'row', gap: 16 },
  main: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  dock: { alignSelf: 'flex-start', borderRadius: DOCK_RADIUS, borderWidth: 1, flexShrink: 0, gap: 12, overflow: 'hidden', padding: 16 },
  head: { alignItems: 'center', flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  title: { flexShrink: 1 },
  body: { flexShrink: 1 },
});

function dockFrame(width: number, top: number, windowHeight: number): ViewStyle {
  const frame = { width, maxHeight: Math.max(MIN_DOCK_HEIGHT, windowHeight - top * 2) };
  const pinned = { position: 'sticky', top, zIndex: STICKY_Z_INDEX };
  return (Platform.OS === WEB_PLATFORM ? { ...frame, ...pinned } : frame) as unknown as ViewStyle;
}

function revealOnOpen(dock: View | null, closeTestID: string): void {
  if (Platform.OS !== WEB_PLATFORM) return;
  const node = dock as unknown as HTMLElement | null;
  node?.scrollIntoView?.({ block: 'nearest' });
  node?.querySelector<HTMLElement>(`[data-testid="${closeTestID}"]`)?.focus({ preventScroll: true });
}

export interface SideDockProps {
  main: React.ReactNode;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
  top?: number;
  closeLabel?: string;
  closeHint?: string;
  testID?: string;
}

/** A panel docked right of the main content, kept in the viewport while the page scrolls; on open it scrolls fully into view and focuses its Close. */
export const SideDock = ({
  main,
  title,
  onClose,
  children,
  width = DEFAULT_WIDTH,
  top = DEFAULT_TOP,
  closeLabel,
  closeHint,
  testID = LAYOUT_TEST_IDS.sideDock,
}: SideDockProps): React.ReactElement => {
  const { theme, t } = useUi();
  const { height } = useWindowDimensions();
  const dockRef = useRef<View>(null);
  const frame = useMemo(() => dockFrame(width, top, height), [width, top, height]);
  const label = closeLabel ?? t(LAYOUT_I18N.dialogClose);
  const closeTestID = `${testID}-close`;

  useEffect(() => revealOnOpen(dockRef.current, closeTestID), [closeTestID]);

  return (
    <View style={styles.row}>
      <View style={styles.main} testID={`${testID}-main`}>{main}</View>
      <View
        ref={dockRef}
        aria-label={title}
        role="complementary"
        style={[styles.dock, frame, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
        testID={testID}
      >
        <View style={styles.head}>
          <View style={styles.title}>
            <AppText kind={TextKind.Title}>{title}</AppText>
          </View>
          <Button
            accessibilityHint={closeHint ?? t(LAYOUT_I18N.closeDialogHint)}
            accessibilityLabel={label}
            label={label}
            testID={closeTestID}
            variant="outline"
            onPress={onClose}
          />
        </View>
        <ScrollView style={styles.body} testID={`${testID}-body`}>
          {children}
        </ScrollView>
      </View>
    </View>
  );
};
