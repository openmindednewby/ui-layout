import { fireEvent, render, screen } from '@testing-library/react';

import { DARK_THEME, LIGHT_THEME } from '../__testing__/badgeThemes';
import { TextLink, linkInkOf } from './TextLink';

describe('linkInkOf', () => {
  it('on a light surface, returns the deep primary step', () => {
    const theme = LIGHT_THEME;

    const ink = linkInkOf(theme);

    expect(ink).toBe('#1d4ed8');
  });

  it('on a dark surface where the deep step is too dim, returns the main primary step', () => {
    const theme = DARK_THEME;

    const ink = linkInkOf(theme);

    expect(ink).toBe('#60a5fa');
  });
});

describe('TextLink', () => {
  it('when pressed, calls onPress once', () => {
    const onPress = jest.fn();
    render(<TextLink accessibilityHint="Opens all events" label="View all" testID="link" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('link'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with any label, keeps a hit box of at least 44 px', () => {
    render(<TextLink accessibilityHint="Opens all events" label="All" testID="link" onPress={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('link'));

    expect({ height: style.minHeight, width: style.minWidth }).toEqual({ height: '44px', width: '44px' });
  });
});
