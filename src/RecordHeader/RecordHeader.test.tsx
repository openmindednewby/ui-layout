import { fireEvent, render, screen } from '@testing-library/react';

import { Breadcrumb, linkPressOf } from './Breadcrumb';
import { actionsStyleOf } from './RecordHeader';
import { RecordActionButton } from './RecordActionButton';

const REASON = 'Not available yet';

describe('RecordActionButton', () => {
  it('with no onPress, shows the disabled reason as the title', () => {
    render(<RecordActionButton disabledReason={REASON} hint="hint" label="Assign" testID="assign" />);

    const button = screen.getByTestId('assign');

    expect(button.getAttribute('title')).toBe(REASON);
  });

  it('with iconOnly and an icon, keeps the label as the accessible name only', () => {
    render(<RecordActionButton iconOnly hint="hint" icon={<span />} label="Notes" testID="notes" onPress={jest.fn()} />);

    const button = screen.getByTestId('notes');

    expect({ name: button.getAttribute('aria-label'), text: button.textContent }).toEqual({ name: 'Notes', text: '' });
  });

  it('when pressed, calls onPress', () => {
    const onPress = jest.fn();
    render(<RecordActionButton hint="hint" label="Notes" testID="notes" onPress={onPress} />);

    fireEvent.click(screen.getByTestId('notes'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Breadcrumb', () => {
  it('when a linked step is pressed, calls its onPress', () => {
    const onPress = jest.fn();
    render(<Breadcrumb accessibilityLabel="trail" items={[{ key: 'list', label: 'Applicants', onPress, testID: 'crumb' }, { key: 'here', label: 'Individuals' }]} />);

    fireEvent.click(screen.getByTestId('crumb'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Breadcrumb href', () => {
  it('with an href on a step, renders that step as a real link to it', () => {
    render(<Breadcrumb accessibilityLabel="trail" items={[{ key: 'list', label: 'Applicants', href: '/applicants', onPress: jest.fn(), testID: 'crumb' }]} />);

    const link = screen.getByTestId('crumb');

    expect(link.closest('a')?.getAttribute('href')).toBe('/applicants');
  });
});

describe('linkPressOf', () => {
  it('with a plain click on a linked step, stops the page load and runs onPress', () => {
    const onPress = jest.fn();
    const preventDefault = jest.fn();

    linkPressOf(onPress, '/applicants')({ preventDefault } as never);

    expect([onPress.mock.calls.length, preventDefault.mock.calls.length]).toEqual([1, 1]);
  });

  it('with a ctrl-click on a linked step, leaves it to the browser', () => {
    const onPress = jest.fn();

    linkPressOf(onPress, '/applicants')({ ctrlKey: true, preventDefault: jest.fn() } as never);

    expect(onPress).not.toHaveBeenCalled();
  });
});

describe('actionsStyleOf', () => {
  it('beside the title, caps the actions at 60% and lets them shrink and wrap', () => {
    const wide = false;

    const style = actionsStyleOf(wide);

    expect({ maxWidth: style.maxWidth, shrink: style.flexShrink, wrap: style.flexWrap }).toEqual({ maxWidth: '60%', shrink: 1, wrap: 'wrap' });
  });
});
