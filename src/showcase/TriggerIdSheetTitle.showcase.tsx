import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomSheet } from '../BottomSheet/BottomSheet';
import { ModalDropdown } from '../ModalDropdown/ModalDropdown';

const MIN_TARGET = 44;
const SHEET_TITLE_SIZE = 18;
const TRIGGER_ID = 'showcase-trigger-id-locale';
const OPTIONS = [
  { label: 'showcase.triggerId.english', value: 'en' },
  { label: 'showcase.triggerId.greek', value: 'el' },
];
const targetStyle = { minHeight: MIN_TARGET, minWidth: MIN_TARGET, justifyContent: 'center' } as const;

/** Showcase story: a dropdown trigger with `triggerNativeID` that a BottomSheet with a small `titleSize` returns focus to. */
export const TriggerIdSheetTitleShowcase = (): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState('en');
  return (
    <View>
      <ModalDropdown
        accessibilityHint="showcase.triggerId.localeHint"
        accessibilityLabel="showcase.triggerId.locale"
        options={OPTIONS}
        testID="showcase-trigger-id-dropdown"
        triggerNativeID={TRIGGER_ID}
        value={locale}
        onChange={setLocale}
      />
      <Pressable
        accessibilityHint="showcase.triggerId.openHint"
        accessibilityLabel="showcase.triggerId.open"
        accessibilityRole="button"
        style={targetStyle}
        testID="showcase-trigger-id-open"
        onPress={() => setOpen(true)}
      >
        <Text>showcase.triggerId.open</Text>
      </Pressable>
      <BottomSheet
        returnFocusID={TRIGGER_ID}
        testID="showcase-trigger-id-sheet"
        title="showcase.triggerId.sheetTitle"
        titleSize={SHEET_TITLE_SIZE}
        visible={open}
        onClose={() => setOpen(false)}
      >
        <Text>showcase.triggerId.sheetBody</Text>
      </BottomSheet>
    </View>
  );
};
