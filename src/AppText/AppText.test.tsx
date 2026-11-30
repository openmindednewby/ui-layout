import { render, screen } from '@testing-library/react';

import { useUi } from '@dloizides/ui-feedback';

import { AppText } from './AppText';
import { TextKind } from './TextKind';

const inkOf = (testID: string): string => getComputedStyle(screen.getByTestId(testID)).color;

const Ink = ({ ink }: { ink: 'text' | 'textSecondary' }): React.ReactElement => {
  const { theme } = useUi();
  return <span data-testid="expected" style={{ color: theme.colors[ink] }} />;
};

describe('AppText', () => {
  it('with the muted kind, uses the secondary ink', () => {
    render(<><AppText kind={TextKind.Muted} testID="actual">x</AppText><Ink ink="textSecondary" /></>);

    const actual = inkOf('actual');

    expect(actual).toBe(inkOf('expected'));
  });

  it('with no kind, uses the primary ink', () => {
    render(<><AppText testID="actual">x</AppText><Ink ink="text" /></>);

    const actual = inkOf('actual');

    expect(actual).toBe(inkOf('expected'));
  });

  it('with an explicit colour, uses that colour over the kind ink', () => {
    render(<AppText color="rgb(1, 2, 3)" kind={TextKind.Small} testID="actual">x</AppText>);

    const actual = inkOf('actual');

    expect(actual).toBe('rgb(1, 2, 3)');
  });

  it('with the title kind, exposes a level 1 heading', () => {
    render(<AppText kind={TextKind.Title}>Monthly plan</AppText>);

    const heading = screen.queryByRole('heading', { level: 1 });

    expect(heading?.textContent).toBe('Monthly plan');
  });

  it('with the body kind, exposes no heading', () => {
    render(<AppText>Monthly plan</AppText>);

    const heading = screen.queryByRole('heading');

    expect(heading).toBeNull();
  });
  it.each([TextKind.Overline, TextKind.Caption])('with the %s kind, uses the secondary ink', (kind) => {
    render(<><AppText kind={kind} testID="actual">x</AppText><Ink ink="textSecondary" /></>);

    const actual = inkOf('actual');

    expect(actual).toBe(inkOf('expected'));
  });

  it('with the overline kind, draws 11/16 capitals', () => {
    render(<AppText kind={TextKind.Overline} testID="actual">Verification</AppText>);

    const style = getComputedStyle(screen.getByTestId('actual'));

    expect({ size: style.fontSize, leading: style.lineHeight, transform: style.textTransform }).toEqual({ size: '11px', leading: '16px', transform: 'uppercase' });
  });

  it('with the caption kind, draws 12/16 in sentence case', () => {
    render(<AppText kind={TextKind.Caption} testID="actual">Issuing country</AppText>);

    const style = getComputedStyle(screen.getByTestId('actual'));

    expect({ size: style.fontSize, leading: style.lineHeight, transform: style.textTransform }).toEqual({ size: '12px', leading: '16px', transform: '' });
  });
});
