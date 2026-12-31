let mockWidth = 1280;
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return { ...actual, useWindowDimensions: () => ({ width: mockWidth, height: 800, scale: 1, fontScale: 1 }) };
});
jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

import { render, screen } from '@testing-library/react';

import type { ModalSize } from '../Modal/ModalSize';
import { ModalShell } from './ModalShell';

const DESKTOP_WIDTH = 1280;
const PHONE_WIDTH = 360;

function sheetMarkup(width: number, size?: ModalSize): string {
  mockWidth = width;
  const view = render(<ModalShell visible size={size} title="Edit item" onCancel={() => undefined} />);
  const markup = screen.getByTestId('template-modal').outerHTML;
  view.unmount();
  return markup;
}

function sheetMaxWidth(width: number, size?: ModalSize): string {
  mockWidth = width;
  render(<ModalShell visible size={size} title="Edit item" onCancel={() => undefined} />);
  return getComputedStyle(screen.getByRole('dialog', { name: 'Edit item' })).maxWidth;
}

describe('ModalShell size', () => {
  it.each([
    ['sm', '360px'],
    ['md', '480px'],
    ['lg', '640px'],
    ['xl', '880px'],
  ] as const)('with size %s on a desktop, is at most %s wide', (size, expected) => {
    const maxWidth = sheetMaxWidth(DESKTOP_WIDTH, size);

    expect(maxWidth).toBe(expected);
  });

  it('with a size on a desktop, dims the screen behind it', () => {
    mockWidth = DESKTOP_WIDTH;

    render(<ModalShell visible size="lg" title="Edit item" onCancel={() => undefined} />);

    expect(screen.getByTestId('template-modal-scrim')).toBeTruthy();
  });

  it('with a size on a phone, renders exactly the sheet without a size', () => {
    const sized = sheetMarkup(PHONE_WIDTH, 'lg');
    const plain = sheetMarkup(PHONE_WIDTH);

    expect(sized).toBe(plain);
  });

  it('without a size on a desktop, has no width limit and no dimming', () => {
    const maxWidth = sheetMaxWidth(DESKTOP_WIDTH);

    expect(maxWidth).toBe('');
    expect(screen.queryByTestId('template-modal-scrim')).toBeNull();
  });
});
