import { render, screen } from '@testing-library/react';

import { StepTrack } from './StepTrack';
import { stepTrackPercent } from './stepTrackPercent';
import { StepTrackState } from './StepTrackState';

const ALL = [StepTrackState.Done, StepTrackState.Current, StepTrackState.Todo, StepTrackState.Failed, StepTrackState.Cancelled];
const stepsOf = (states: readonly StepTrackState[]) => states.map((state, index) => ({ key: String(index), label: `Part ${index}`, state, stateText: `is ${state}` }));

describe('StepTrack', () => {
  it('with one step in each state, marks every state differently', () => {
    render(<StepTrack label="Steps" steps={stepsOf(ALL)} testID="track" />);

    const marks = ALL.map((_state, index) => screen.getByText(`Part ${index}`).previousElementSibling?.textContent);

    expect(new Set(marks).size).toBe(ALL.length);
  });

  it('with one step in each state, says each state and hides the marks from a screen reader', () => {
    render(<StepTrack label="Steps" steps={stepsOf(ALL)} testID="track" />);

    const spoken = screen.getAllByRole('listitem').map((item) => Array.from(item.children).filter((part) => part.getAttribute('aria-hidden') !== 'true').map((part) => part.textContent).join(''));

    expect(spoken).toEqual(['Part 0, is done', 'Part 1, is current', 'Part 2, is todo', 'Part 3, is failed', 'Part 4, is cancelled']);
  });

  it('with a current step, names only that one as the current step', () => {
    render(<StepTrack label="Steps" steps={stepsOf(ALL)} testID="track" />);

    const current = screen.getAllByRole('listitem').map((item) => item.getAttribute('aria-current'));

    expect(current).toEqual([null, 'step', null, null, null]);
  });
});

describe('stepTrackPercent', () => {
  it.each([
    ['one of four done, the others failed, cancelled and open', [StepTrackState.Done, StepTrackState.Failed, StepTrackState.Cancelled, StepTrackState.Todo], 25],
    ['no steps', [], 0],
  ])('with %s, returns the share that is done', (_name, states, expected) => {
    const percent = stepTrackPercent(stepsOf(states));

    expect(percent).toBe(expected);
  });
});
