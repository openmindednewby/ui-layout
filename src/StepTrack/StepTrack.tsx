import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { STEP_MARK } from './stepMark';
import { StepTrackIconItem, stepTrackIconRow } from './StepTrackIcons';
import type { StepTrackIconLook } from './StepTrackIcons';
import { StepTrackState } from './StepTrackState';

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
  /** Icon look only: the step's icon, the line under its name and its status mark; each icon gets the colour to draw in. */
  icon?: (color: string) => React.ReactNode;
  detail?: string;
  markIcon?: (color: string) => React.ReactNode;
}

export interface StepTrackProps {
  steps: readonly StepTrackStep[];
  label: string;
  testID: string;
  bar?: React.ReactNode;
  look?: StepTrackIconLook;
}

const currentProps = (state: StepTrackState): object => (state === StepTrackState.Current ? { 'aria-current': 'step' } : {});

/** Named steps in one wrapping line, each with a mark for its state, and a slot under them for a progress bar; `look` draws each step as an icon with a status mark. */
export const StepTrack = ({ steps, label, testID, bar, look }: StepTrackProps): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={styles.stack} testID={testID}>
      <View aria-label={label} role="list" style={look === undefined ? styles.row : stepTrackIconRow}>
        {steps.map((step, index) => {
          if (look !== undefined) return <StepTrackIconItem key={step.key} current={currentProps(step.state)} look={look} step={step} testID={`${testID}-step-${step.key}`} />;
          const ink = { color: step.state === StepTrackState.Todo ? colors.textSecondary : colors.text };
          const words = [styles.text, PLAIN.includes(step.state) ? null : styles.bold, ink];
          return (
            <View key={step.key} role="listitem" style={styles.item} testID={`${testID}-step-${step.key}`} {...currentProps(step.state)}>
              {index === 0 ? null : <View aria-hidden style={[styles.joint, { backgroundColor: colors.border }]} />}
              <Text aria-hidden style={words}>{STEP_MARK[step.state]}</Text>
              <Text style={words}>{step.label}</Text>
              <Text style={styles.spoken}>{`, ${step.stateText}`}</Text>
            </View>
          );
        })}
      </View>
      {bar}
    </View>
  );
};
