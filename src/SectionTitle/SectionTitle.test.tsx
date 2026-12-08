import { render, screen } from '@testing-library/react';

import { SectionTitle } from './SectionTitle';

describe('SectionTitle', () => {
  it('with an action, keeps the heading and the action in the same row', () => {
    render(<SectionTitle action={<button data-testid="anchor" type="button" />} label="Overview" testID="title" />);

    expect({ heading: screen.getByTestId('title-text').getAttribute('role'), sameRow: screen.getByTestId('title').contains(screen.getByTestId('anchor')) }).toEqual({ heading: 'heading', sameRow: true });
  });

  it('without an action, renders only the heading', () => {
    render(<SectionTitle label="Overview" testID="title" />);

    expect(screen.getByTestId('title').children).toHaveLength(1);
  });
});
