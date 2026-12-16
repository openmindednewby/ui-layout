import React, { useRef, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { useMenuKeyboard } from '../ModalDropdown/useMenuKeyboard';
import { ExplainedMenuRow } from './ExplainedMenuRow';
import { useCloseOnOutsidePress } from './useCloseOnOutsidePress';
import { useMenuFocus } from './useMenuFocus';

import type { ExplainedMenuItem } from './ExplainedMenuItem';

const MAX_WIDTH = 420;

const styles = StyleSheet.create({
  menu: { borderRadius: 10, borderWidth: 1, gap: 4, maxWidth: MAX_WIDTH, padding: 4, width: '100%' },
});

export interface ExplainedMenuProps<TKey extends string> {
  items: ReadonlyArray<ExplainedMenuItem<TKey>>;
  label: string;
  testID: string;
  ink?: string;
  onPick: (key: TKey) => void;
  onClose: () => void;
}

export const ExplainedMenu = <TKey extends string>({ items, label, testID, ink, onPick, onClose }: ExplainedMenuProps<TKey>): React.ReactElement => {
  const { colors } = useUi().theme;
  const menuRef = useRef<View>(null);
  const entries = useRef<Array<View | null>>([]);
  const [highlighted, setHighlighted] = useState(0);
  useMenuFocus(menuRef, entries, highlighted);
  useCloseOnOutsidePress(menuRef, onClose);
  const pickHighlighted = (): void => {
    const item = items[highlighted];
    if (item !== undefined && !item.isOff) onPick(item.key);
  };
  useMenuKeyboard({ closesOnOutsidePress: false, containerRef: menuRef, enabled: true, itemCount: items.length, menuRef, onClose, onHighlightChange: setHighlighted, onSelectHighlighted: pickHighlighted });
  const keys = {
    onKeyDown: (event: { key: string; preventDefault: () => void }): void => {
      if (event.key === 'Tab') onClose();
      if (event.key !== ' ') return;
      event.preventDefault();
      pickHighlighted();
    },
  } as object;
  return (
    <View ref={menuRef} {...keys} accessibilityLabel={label} accessibilityRole="menu" style={[styles.menu, { backgroundColor: colors.surface, borderColor: colors.border }]} testID={testID}>
      {items.map((item, index) => (
        <ExplainedMenuRow key={item.key} entryRef={(node) => { entries.current[index] = node; }} ink={ink ?? colors.text} isHighlighted={index === highlighted} item={item} onPick={() => onPick(item.key)} />
      ))}
    </View>
  );
};
