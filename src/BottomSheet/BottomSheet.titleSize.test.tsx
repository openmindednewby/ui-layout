import { render, screen } from '@testing-library/react';

import { BottomSheet } from './BottomSheet';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

const DEFAULT_TITLE_SIZE = '24px';

const renderSheet = (titleSize?: number): void => {
  render(
    <BottomSheet title="Edit name" titleSize={titleSize} visible onClose={jest.fn()}>
      <input data-testid="sheet-field" />
    </BottomSheet>,
  );
};

describe('BottomSheet titleSize', () => {
  it('with titleSize 18, renders the title at 18 px', () => {
    renderSheet(18);

    const { fontSize } = getComputedStyle(screen.getByText('Edit name'));

    expect(fontSize).toBe('18px');
  });

  it('without titleSize, keeps the 24 px title', () => {
    renderSheet();

    const { fontSize } = getComputedStyle(screen.getByText('Edit name'));

    expect(fontSize).toBe(DEFAULT_TITLE_SIZE);
  });
});
