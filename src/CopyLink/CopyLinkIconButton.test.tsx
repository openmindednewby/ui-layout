import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { CopyLinkIconButton } from './CopyLinkIconButton';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name, testID }: { name: string; testID?: string }) => <span data-icon={name} data-testid={testID} />,
}));

const LABELS = { copy: 'copy', copied: 'copied', failed: 'failed' };
const LINK = 'https://example.test/a?section=overview';

describe('CopyLinkIconButton', () => {
  it('with an empty link, renders nothing', () => {
    render(<CopyLinkIconButton hint="hint" labels={LABELS} link="" testID="copy" />);

    expect(screen.queryByTestId('copy')).toBeNull();
  });

  it('with a link and no copy yet, names the button with the copy label and shows the link icon', () => {
    render(<CopyLinkIconButton hint="hint" labels={LABELS} link={LINK} testID="copy" />);

    expect({ label: screen.getByTestId('copy').getAttribute('aria-label'), icon: screen.getByTestId('copy-icon').getAttribute('data-icon') }).toEqual({ label: 'copy', icon: 'link' });
  });

  it('when pressed and the clipboard accepts, writes the link and switches to the copied label and check icon', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<CopyLinkIconButton hint="hint" labels={LABELS} link={LINK} testID="copy" />);

    fireEvent.click(screen.getByTestId('copy'));

    await waitFor(() => expect(screen.getByTestId('copy').getAttribute('aria-label')).toBe('copied'));
    expect({ written: writeText.mock.calls[0]?.[0], icon: screen.getByTestId('copy-icon').getAttribute('data-icon') }).toEqual({ written: LINK, icon: 'check' });
  });
  it('with a writer given, copies the link through the writer instead of the clipboard', async () => {
    const writer = jest.fn().mockResolvedValue(undefined);
    render(<CopyLinkIconButton hint="hint" labels={LABELS} link={LINK} testID="copy" writer={writer} />);

    fireEvent.click(screen.getByTestId('copy'));

    await waitFor(() => expect(screen.getByTestId('copy').getAttribute('aria-label')).toBe('copied'));
    expect(writer).toHaveBeenCalledWith(LINK);
  });
});
