import React from 'react';

import { Platform, Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { MIN_TARGET_PX } from '../constants';

const FONT_SIZE = 13;
const GAP = 6;
const SEPARATOR = '›';
const BACK = '‹';

const styles = StyleSheet.create({
  link: { justifyContent: 'center', minHeight: MIN_TARGET_PX },
  row: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  text: { fontSize: FONT_SIZE, fontWeight: '500' },
});

export interface BreadcrumbItem {
  key: string;
  label: string;
  onPress?: () => void;
  href?: string;
  accessibilityHint?: string;
  testID?: string;
}

export interface BreadcrumbProps {
  items: ReadonlyArray<BreadcrumbItem>;
  accessibilityLabel: string;
  accessibilityHint?: string;
  testID?: string;
}

interface ClickLike {
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  preventDefault?: () => void;
}

/** A press on a linked step: a modified click stays with the browser (new tab), a plain one runs onPress in place. */
export function linkPressOf(onPress: () => void, href: string | undefined): (event?: GestureResponderEvent) => void {
  return (event) => {
    const click = (event ?? {}) as ClickLike;
    if (href !== undefined && (click.metaKey === true || click.ctrlKey === true || click.shiftKey === true || click.altKey === true)) return;
    if (href !== undefined) click.preventDefault?.();
    onPress();
  };
}

function webLinkOf(href: string | undefined): object {
  return Platform.OS === 'web' && href !== undefined ? { href } : {};
}

/** A compact text trail back to the parent list; a step without onPress is the current place. */
export const Breadcrumb = ({ items, accessibilityLabel, accessibilityHint, testID }: BreadcrumbProps): React.ReactElement => {
  const { theme } = useUi();
  const muted = { color: theme.colors.textSecondary };
  return (
    <View accessibilityHint={accessibilityHint} aria-label={accessibilityLabel} style={styles.row} testID={testID}>
      <Text aria-hidden style={[styles.text, muted]}>{BACK}</Text>
      {items.map((item, index) => (
        <React.Fragment key={item.key}>
          {index > 0 ? <Text aria-hidden style={[styles.text, muted]}>{SEPARATOR}</Text> : null}
          {item.onPress === undefined ? (
            <Text style={[styles.text, muted]} testID={item.testID}>{item.label}</Text>
          ) : (
            <Pressable {...webLinkOf(item.href)} accessibilityHint={item.accessibilityHint} accessibilityLabel={item.label} accessibilityRole="link" style={styles.link} testID={item.testID} onPress={linkPressOf(item.onPress, item.href)}>
              <Text style={[styles.text, { color: theme.colors.text }]}>{item.label}</Text>
            </Pressable>
          )}
        </React.Fragment>
      ))}
    </View>
  );
};

export default Breadcrumb;
