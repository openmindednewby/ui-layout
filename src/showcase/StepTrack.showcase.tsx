import React from 'react';

import { View } from 'react-native';

import { StepTrack } from '../StepTrack/StepTrack';
import { StepTrackState } from '../StepTrack/StepTrackState';

import type { StepTrackStep } from '../StepTrack/StepTrack';

const GAP = 12;

const stepsOf = (middle: StepTrackState): StepTrackStep[] =>
  [StepTrackState.Done, middle, StepTrackState.Todo].map((state, index) => ({ key: String(index), label: `showcase.stepTrack.step${index}`, state, stateText: `showcase.stepTrack.${state}` }));

/** Showcase story: a track under way, one with a failed step and one that was cancelled. */
export const StepTrackShowcase = (): React.ReactElement => (
  <View style={{ gap: GAP }}>
    <StepTrack label="showcase.stepTrack.label" steps={stepsOf(StepTrackState.Current)} testID="showcase-step-track" />
    <StepTrack label="showcase.stepTrack.label" steps={stepsOf(StepTrackState.Failed)} testID="showcase-step-track-failed" />
    <StepTrack label="showcase.stepTrack.label" steps={stepsOf(StepTrackState.Cancelled)} testID="showcase-step-track-cancelled" />
  </View>
);
