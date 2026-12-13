import { render, screen } from '@testing-library/react';

import { IdChip } from './IdChip';
import { IdEllipsis } from './IdEllipsis';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name }: { name: string }) => <span data-icon={name} />,
}));

const ID = '982432bc-1a2f-470e-8bd1-5660d0ebbdf6';

describe('IdChip ellipsis', () => {
  it('with IdEllipsis.Wrap, breaks the id anywhere onto more lines instead of cutting it', () => {
    render(<IdChip compact accessibilityHint="hint" accessibilityLabel="a11y" ellipsis={IdEllipsis.Wrap} label="Record" testID="chip" value={ID} valueTestID="chip-value" />);

    const style = getComputedStyle(screen.getByTestId('chip-value'));

    expect({ whiteSpace: style.whiteSpace, wordBreak: style.wordBreak }).toEqual({ whiteSpace: expect.not.stringMatching(/^nowrap$/), wordBreak: 'break-all' });
  });
});
