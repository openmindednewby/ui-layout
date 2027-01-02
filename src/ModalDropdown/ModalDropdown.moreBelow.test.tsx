import { act, fireEvent, render, screen } from '@testing-library/react';

import { DropdownVariant } from './DropdownVariant';
import { ModalDropdown } from './ModalDropdown';

const OPTIONS = Array.from({ length: 14 }, (_, index) => ({ label: `Page ${index + 1}`, value: index + 1 }));
const ROW_HEIGHT = 44;
const CONTENT_HEIGHT = OPTIONS.length * ROW_HEIGHT;

let mockLayout = { viewport: 0, content: 0 };
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  const React = jest.requireActual('react');
  const ScrollView = React.forwardRef((props: Record<string, unknown>, ref: unknown) => {
    const { onLayout, onContentSizeChange } = props as {
      onLayout?: (event: unknown) => void;
      onContentSizeChange?: (width: number, height: number) => void;
    };
    React.useEffect(() => {
      onLayout?.({ nativeEvent: { layout: { height: mockLayout.viewport } } });
      onContentSizeChange?.(200, mockLayout.content);
    }, [onLayout, onContentSizeChange]);
    return React.createElement(actual.ScrollView, { ...props, ref });
  });
  return Object.defineProperty(Object.create(actual), 'ScrollView', { value: ScrollView });
});

function openMenu(viewport: number): void {
  mockLayout = { viewport, content: CONTENT_HEIGHT };
  render(
    <ModalDropdown
      accessibilityHint="Open a page"
      accessibilityLabel="Menu"
      options={OPTIONS}
      testID="pages"
      value={1}
      variant={DropdownVariant.Menu}
      onChange={jest.fn()}
    />,
  );
  fireEvent.click(screen.getByTestId('pages'));
}

describe('ModalDropdown inline menu', () => {
  it('with rows left below, shows the more hint', () => {
    const shorterThanContent = 300;

    openMenu(shorterThanContent);

    expect(screen.getByTestId('pages-menu-more')).toBeTruthy();
  });

  it('with every row visible, shows no more hint', () => {
    const fitsAllRows = CONTENT_HEIGHT;

    openMenu(fitsAllRows);

    expect(screen.queryByTestId('pages-menu-more')).toBeNull();
  });

  it('with the list scrolled to its end, hides the more hint', () => {
    openMenu(300);
    const list = screen.getByTestId('pages-menu-list');

    act(() => {
      list.scrollTop = CONTENT_HEIGHT - 300;
      fireEvent.scroll(list);
    });

    expect(screen.queryByTestId('pages-menu-more')).toBeNull();
  });

  it('with a tall window, lets the list grow past 300 px', () => {
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 900 });

    openMenu(CONTENT_HEIGHT);

    expect(parseFloat(screen.getByTestId('pages-menu-list').style.maxHeight)).toBeGreaterThan(CONTENT_HEIGHT);
  });
});
