import { fireEvent, render, screen } from '@testing-library/react';

import { SummaryDisclosure } from './SummaryDisclosure';

const renderDisclosure = (defaultOpen: boolean): void => {
  render(
    <SummaryDisclosure defaultOpen={defaultOpen} showAllLabel="Show all" showFewerLabel="Show fewer" summary={<span data-testid="summary">summary</span>} testID="d" toggleHint="Toggles the rest">
      <span data-testid="rest">rest</span>
    </SummaryDisclosure>,
  );
};

describe('SummaryDisclosure', () => {
  it('when closed, keeps the summary and hides the rest', () => {
    renderDisclosure(false);

    const rest = screen.queryByTestId('rest');

    expect(rest).toBeNull();
    expect(screen.getByTestId('summary')).toBeTruthy();
  });

  it('with the toggle pressed, shows the rest and offers Show fewer', () => {
    renderDisclosure(false);

    fireEvent.click(screen.getByTestId('d-toggle'));

    expect(screen.getByTestId('rest')).toBeTruthy();
    expect(screen.getByText('Show fewer')).toBeTruthy();
  });

  it('when open by default and toggled, hides the rest again', () => {
    renderDisclosure(true);

    fireEvent.click(screen.getByTestId('d-toggle'));

    expect(screen.queryByTestId('rest')).toBeNull();
  });

  it('when controlled and toggled, reports the next state and keeps the given one', () => {
    const onOpenChange = jest.fn();
    render(<SummaryDisclosure open={false} showAllLabel="Show all" showFewerLabel="Show fewer" testID="c" toggleHint="Toggles" onOpenChange={onOpenChange}><span data-testid="body">body</span></SummaryDisclosure>);

    fireEvent.click(screen.getByTestId('c-toggle'));

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByTestId('body')).toBeNull();
  });

  it('when compact, puts the summary and the toggle in one head row', () => {
    render(<SummaryDisclosure compact showAllLabel="Open" showFewerLabel="Close" summary={<span data-testid="line">line</span>} testID="k" toggleHint="Toggles"><span>body</span></SummaryDisclosure>);

    const head = screen.getByTestId('k-head');

    expect(head.contains(screen.getByTestId('line'))).toBe(true);
    expect(head.contains(screen.getByTestId('k-toggle'))).toBe(true);
  });

  it('when not compact, renders no head row', () => {
    renderDisclosure(false);

    const head = screen.queryByTestId('d-head');

    expect(head).toBeNull();
  });
});
