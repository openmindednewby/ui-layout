import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { StepTrackState } from './StepTrackState';

const MARK: Readonly<Record<StepTrackState, string>> = {
  [StepTrackState.Done]: '\u2713',
  [StepTrackState.Current]: '\u25cf',
  [StepTrackState.Todo]: '\u25cb',
  [StepTrackState.Failed]: '\u2715',
  [StepTrackState.Cancelled]: '\u2013',
};
const PLAIN: readonly StepTrackState[] = [StepTrackState.Done, StepTrackState.Todo];

const styles = StyleSheet.create({
  bold: { fontWeight: '700' },
  item: { alignItems: 'center', columnGap: 8, flexDirection: 'row', maxWidth: '100%' },
  joint: { height: 1, width: 16 },
  row: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  spoken: { height: 1, overflow: 'hidden', position: 'absolute', width: 1 },
  stack: { gap: 8 },
  text: { flexShrink: 1, fontSize: 13, lineHeight: 18 },
});

export interface StepTrackStep {
  key: string;
  label: string;
  stateText: string;
  state: StepTrackState;
}

export interface StepTrackProps {
  steps: readonly StepTrackStep[];
  label: string;
  testID: string;
  bar?: React.ReactNode;
}

const currentProps = (state: StepTrackState): object => (state === StepTrackState.Current ? { 'aria-current': 'step' } : {});

/** Named steps in one wrapping line, each with a mark for its state, and a slot under them for a progress bar. */
export const StepTrack = ({ steps, label, testID, bar }: StepTrackProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={styles.stack} testID={testID}>
      <View aria-label={label} role="list" style={styles.row}>
        {steps.map((step, index) => {
          const ink = { color: step.state === StepTrackState.Todo ? colors.textSecondary : colors.text };
          const look = [styles.text, PLAIN.includes(step.state) ? null : styles.bold, ink];
          return (
            <View key={step.key} role="listitem" style={styles.item} testID={`${testID}-step-${step.key}`} {...currentProps(step.state)}>
              {index === 0 ? null : <View aria-hidden style={[styles.joint, { backgroundColor: colors.border }]} />}
              <Text aria-hidden style={look}>{MARK[step.state]}</Text>
              <Text style={look}>{step.label}</Text>
              <Text style={styles.spoken}>{`, ${step.stateText}`}</Text>
            </View>
          );
        })}
      </View>
      {bar}
    </View>
  );
};
