import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Modal } from '../Modal/Modal';

const MIN_TARGET = 44;
const targetStyle = { minHeight: MIN_TARGET, minWidth: MIN_TARGET, justifyContent: 'center' } as const;

interface TargetProps {
  label: string;
  testID: string;
  onPress: () => void;
}

const Target = ({ label, testID, onPress }: TargetProps): React.ReactElement => (
  <Pressable accessibilityHint={`${label}Hint`} accessibilityLabel={label} accessibilityRole="button" style={targetStyle} testID={testID} onPress={onPress}>
    <Text>{label}</Text>
  </Pressable>
);

/** Showcase story: confirming the first Modal opens the second while the first still fades out; focus ends on the second's named Done. */
export const ModalOverlapFocusShowcase = (): React.ReactElement => {
  const [step, setStep] = useState(0);
  return (
    <View>
      <Target label="showcase.modalOverlapFocus.open" testID="showcase-overlap-open" onPress={() => setStep(1)} />
      <Modal initialFocusTestID="showcase-overlap-first-confirm" testID="showcase-overlap-first" title="showcase.modalOverlapFocus.first" visible={step === 1} onClose={() => setStep(0)}>
        <Target label="showcase.modalOverlapFocus.confirm" testID="showcase-overlap-first-confirm" onPress={() => setStep(2)} />
      </Modal>
      <Modal initialFocusTestID="showcase-overlap-second-done" testID="showcase-overlap-second" title="showcase.modalOverlapFocus.second" visible={step === 2} onClose={() => setStep(0)}>
        <Target label="showcase.modalOverlapFocus.more" testID="showcase-overlap-second-more" onPress={() => setStep(1)} />
        <Target label="showcase.modalOverlapFocus.done" testID="showcase-overlap-second-done" onPress={() => setStep(0)} />
      </Modal>
    </View>
  );
};
