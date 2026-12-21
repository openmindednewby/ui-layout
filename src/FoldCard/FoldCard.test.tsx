import { fireEvent, render, screen } from '@testing-library/react';

import { FoldCard } from './FoldCard';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name, testID }: { name: string; testID?: string }) => <span data-icon={name} data-testid={testID} />,
}));

const expandedOf = (testID: string): string | null => screen.getByTestId(`${testID}-fold`).getAttribute('aria-expanded');

describe('FoldCard', () => {
  it('on load, is open', () => {
    render(<FoldCard hint="Folds" testID="c" title="Card">body</FoldCard>);

    const expanded = expandedOf('c');

    expect(expanded).toBe('true');
  });

  it('with the header pressed, folds and reports it', () => {
    const onOpenChange = jest.fn();
    render(<FoldCard hint="Folds" testID="c" title="Card" onOpenChange={onOpenChange}>body</FoldCard>);

    fireEvent.click(screen.getByTestId('c-fold'));

    expect([expandedOf('c'), onOpenChange.mock.calls]).toEqual(['false', [[false]]]);
  });

  it('when controlled, reports the press and keeps the given state', () => {
    const onOpenChange = jest.fn();
    render(<FoldCard open hint="Folds" testID="c" title="Card" onOpenChange={onOpenChange}>body</FoldCard>);

    fireEvent.click(screen.getByTestId('c-fold'));

    expect([expandedOf('c'), onOpenChange.mock.calls]).toEqual(['true', [[false]]]);
  });

  it('with bar colours, paints the header and the title in them', () => {
    render(<FoldCard bar={{ background: 'rgb(1, 2, 3)', ink: 'rgb(250, 251, 252)' }} hint="Folds" testID="c" title="Card">body</FoldCard>);

    const colours = [getComputedStyle(screen.getByTestId('c-fold')).backgroundColor, getComputedStyle(screen.getByText('Card')).color];

    expect(colours).toEqual(['rgb(1, 2, 3)', 'rgb(250, 251, 252)']);
  });

  it('with bar colours, keeps them off the card, so they never show at the corners of the body', () => {
    render(<FoldCard bar={{ background: 'rgb(1, 2, 3)', ink: 'rgb(250, 251, 252)' }} hint="Folds" testID="c" title="Card">body</FoldCard>);

    const behindBody = getComputedStyle(screen.getByTestId('c')).backgroundColor;

    expect(behindBody).toBe('rgba(0, 0, 0, 0)');
  });

  it('with a header inset, pads the header by it and keeps the 44 px target', () => {
    render(<FoldCard headerInset={{ x: 12, y: 0 }} hint="Folds" testID="c" title="Card">body</FoldCard>);

    const style = getComputedStyle(screen.getByTestId('c-fold'));

    expect([style.paddingLeft, style.paddingTop, style.paddingBottom, style.minHeight]).toEqual(['12px', '0px', '0px', '44px']);
  });

  it('with only the vertical header inset, keeps the default 16 px at the sides', () => {
    render(<FoldCard headerInset={{ y: 0 }} hint="Folds" testID="c" title="Card">body</FoldCard>);

    const style = getComputedStyle(screen.getByTestId('c-fold'));

    expect([style.paddingLeft, style.paddingTop]).toEqual(['16px', '0px']);
  });

  it('without a header inset, keeps the default 12 px by 16 px padding', () => {
    render(<FoldCard hint="Folds" testID="c" title="Card">body</FoldCard>);

    const style = getComputedStyle(screen.getByTestId('c-fold'));

    expect([style.paddingLeft, style.paddingTop]).toEqual(['16px', '12px']);
  });

  it('with a label, names the header by it and not by the title', () => {
    render(<FoldCard hint="Folds" label="Card, 2 of 3" testID="c" title="Card">body</FoldCard>);

    const name = screen.getByTestId('c-fold').getAttribute('aria-label');

    expect(name).toBe('Card, 2 of 3');
  });
});
