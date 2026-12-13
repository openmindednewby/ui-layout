import { render, screen } from '@testing-library/react';

import { DriftChip } from './DriftChip';

describe('DriftChip label', () => {
  it('with a label wider than the chip, wraps onto more lines instead of cutting it with an ellipsis', () => {
    render(<DriftChip accessibilityHint="hint" accessibilityLabel="a11y" badge="v3" label="Workflow frontend-v1-passive-liveness.face-match-and-document" size="sm" testID="chip" />);

    const whiteSpace = getComputedStyle(screen.getByTestId('chip-label')).whiteSpace;

    expect(whiteSpace).not.toBe('nowrap');
  });
});
