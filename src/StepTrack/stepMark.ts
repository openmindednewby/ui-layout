import { StepTrackState } from './StepTrackState';

/** The text mark of each step state. */
export const STEP_MARK: Readonly<Record<StepTrackState, string>> = {
  [StepTrackState.Done]: '\u2713',
  [StepTrackState.Current]: '\u25cf',
  [StepTrackState.Todo]: '\u25cb',
  [StepTrackState.Failed]: '\u2715',
  [StepTrackState.Cancelled]: '\u2013',
};
