let mockWidth = 1280;
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return { ...actual, useWindowDimensions: () => ({ width: mockWidth, height: 800, scale: 1, fontScale: 1 }) };
});

import { render, screen } from '@testing-library/react';

import { CONTROL_HEIGHT_PX, TAP_TARGET_PX } from '@dloizides/design-tokens';

import { ModalDropdown } from './ModalDropdown';

const DESKTOP_WIDTH = 1280;
const PHONE_WIDTH = 390;

function triggerMinHeight(showCaret: boolean): number {
  render(
    <ModalDropdown
      testID="d"
      accessibilityLabel="Status"
      accessibilityHint="Pick a status"
      value="a"
      options={[{ label: 'Alpha', value: 'a' }]}
      onChange={jest.fn()}
      showCaret={showCaret}
    />,
  );
  const style = screen.getByTestId('d').getAttribute('style') ?? '';
  const match = /min-height:\s*([\d.]+)px/.exec(style);
  return match === null ? Number.NaN : Number(match[1]);
}

describe('ModalDropdown trigger height', () => {
  it('on a desktop viewport, uses the shared compact control height', () => {
    mockWidth = DESKTOP_WIDTH;

    const height = triggerMinHeight(false);

    expect(height).toBe(CONTROL_HEIGHT_PX);
  });

  it('on a desktop viewport with a caret, uses the shared compact control height', () => {
    mockWidth = DESKTOP_WIDTH;

    const height = triggerMinHeight(true);

    expect(height).toBe(CONTROL_HEIGHT_PX);
  });

  it('on a phone viewport with a caret, keeps the touch target height', () => {
    mockWidth = PHONE_WIDTH;

    const height = triggerMinHeight(true);

    expect(height).toBe(TAP_TARGET_PX);
  });
});
