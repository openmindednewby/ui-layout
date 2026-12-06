import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Modal } from '../Modal/Modal';

const MIN_TARGET = 44;
const THUMB_ID = 'showcase-return-focus-thumb';
const targetStyle = { minHeight: MIN_TARGET, minWidth: MIN_TARGET, justifyContent: 'center' } as const;

/** Showcase story: a Modal whose opener is drawn again while open; closing returns focus to the new opener through `returnFocusID`. */
export const ModalReturnFocusShowcase = (): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  return (
    <View>
      <Pressable
        key={round}
        accessibilityHint="showcase.modalReturnFocus.openHint"
        accessibilityLabel="showcase.modalReturnFocus.open"
        accessibilityRole="button"
        nativeID={THUMB_ID}
        style={targetStyle}
        testID={THUMB_ID}
        onPress={() => setOpen(true)}
      >
        <Text>showcase.modalReturnFocus.open</Text>
      </Pressable>
      <Modal returnFocusID={THUMB_ID} testID="showcase-return-focus" title="showcase.modalReturnFocus.title" visible={open} onClose={() => setOpen(false)}>
        <Pressable
          accessibilityHint="showcase.modalReturnFocus.redrawHint"
          accessibilityLabel="showcase.modalReturnFocus.redraw"
          accessibilityRole="button"
          style={targetStyle}
          testID="showcase-return-focus-redraw"
          onPress={() => setRound((value) => value + 1)}
        >
          <Text>showcase.modalReturnFocus.redraw</Text>
        </Pressable>
      </Modal>
    </View>
  );
};
