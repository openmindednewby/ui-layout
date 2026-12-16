import { StepTrackState } from './StepTrackState';

const WHOLE = 100;

/** The share of the steps that are done, 0 to 100; 0 without steps. */
export function stepTrackPercent(steps: ReadonlyArray<{ readonly state: StepTrackState }>): number {
  if (steps.length === 0) return 0;
  return (steps.filter((step) => step.state === StepTrackState.Done).length / steps.length) * WHOLE;
}
