import { render, screen } from '@testing-library/react';

import { ThumbnailSlot } from './ThumbnailSlot';

describe('ThumbnailSlot', () => {
  it('with colours, paints the dashed frame with them', () => {
    render(<ThumbnailSlot caption="Selfie" colors={{ border: 'rgb(1, 2, 3)', fill: 'rgb(4, 5, 6)', text: 'rgb(7, 8, 9)', caption: 'rgb(10, 11, 12)' }} mark="IMG" testID="thumb" />);

    const box = getComputedStyle(screen.getByTestId('thumb-box'));

    expect({ fill: box.backgroundColor, style: box.borderTopStyle }).toEqual({ fill: 'rgb(4, 5, 6)', style: 'dashed' });
  });
});

describe('ThumbnailSlot with an image', () => {
  const image = { uri: 'https://example.test/selfie.png', accessibilityLabel: 'Selfie photo' };

  it('with an image, shows the labelled picture instead of the mark', () => {
    render(<ThumbnailSlot caption="Selfie" image={image} mark="IMG" testID="thumb" />);

    const picture = screen.getByTestId('thumb-image');

    expect({ label: picture.getAttribute('aria-label'), mark: screen.queryByText('IMG') }).toEqual({ label: 'Selfie photo', mark: null });
  });

  it('with an image, draws a solid frame', () => {
    render(<ThumbnailSlot caption="Selfie" image={image} mark="IMG" testID="thumb" />);

    const box = getComputedStyle(screen.getByTestId('thumb-box'));

    expect(box.borderTopStyle).toBe('solid');
  });

  it('without an image, keeps the mark placeholder', () => {
    render(<ThumbnailSlot caption="Selfie" mark="IMG" testID="thumb" />);

    const mark = screen.queryByText('IMG');

    expect({ mark: mark !== null, image: screen.queryByTestId('thumb-image') }).toEqual({ mark: true, image: null });
  });
});
