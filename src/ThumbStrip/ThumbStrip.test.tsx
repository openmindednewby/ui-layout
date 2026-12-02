import { render, screen } from '@testing-library/react';
import { useWindowDimensions } from 'react-native';

import { ThumbStrip, thumbSizeAt } from './ThumbStrip';

jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  return { ...actual, useWindowDimensions: jest.fn() };
});

const PHONE = { width: 360, height: 640, scale: 1, fontScale: 1 };
const DESKTOP = { width: 1280, height: 800, scale: 1, fontScale: 1 };
const PORTRAIT = 0.75;
const ITEMS = [
  { key: 'front', mark: 'ID', caption: 'Front', image: { uri: 'https://example.test/front.png', accessibilityLabel: 'Front picture' } },
  { key: 'back', mark: 'ID', caption: 'Back' },
];

function boxOf(key: string): { width: string; height: string } {
  const box = screen.getByTestId(`strip-${key}-box`);
  return { width: box.style.width, height: box.style.height };
}

describe('thumbSizeAt', () => {
  it('with a phone, gives 96 px so three fit a 336 px column', () => {
    const size = thumbSizeAt(false);

    expect(size).toBe(96);
  });

  it('with a wide screen, gives 140 px', () => {
    const size = thumbSizeAt(true);

    expect(size).toBe(140);
  });
});

describe('ThumbStrip', () => {
  it('at 360 with a portrait ratio, sizes every thumb 96 x 128', () => {
    jest.mocked(useWindowDimensions).mockReturnValue(PHONE);
    render(<ThumbStrip aspectRatio={PORTRAIT} items={ITEMS} testID="strip" />);

    const sizes = [boxOf('front'), boxOf('back')];

    expect(sizes).toEqual([{ width: '96px', height: '128px' }, { width: '96px', height: '128px' }]);
  });

  it('at 1280 on web, sizes the thumbs 140 px square', () => {
    jest.mocked(useWindowDimensions).mockReturnValue(DESKTOP);
    render(<ThumbStrip items={ITEMS} testID="strip" />);

    const size = boxOf('back');

    expect(size).toEqual({ width: '140px', height: '140px' });
  });

  it('with an item without an image, shows its mark as placeholder', () => {
    jest.mocked(useWindowDimensions).mockReturnValue(PHONE);
    render(<ThumbStrip items={ITEMS} testID="strip" />);

    const box = screen.getByTestId('strip-back-box');

    expect({ mark: box.textContent, image: screen.queryByTestId('strip-back-image') }).toEqual({ mark: 'ID', image: null });
  });
});
