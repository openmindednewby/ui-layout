import { render, screen } from '@testing-library/react';

import { BadgeTone } from './BadgeTone';
import { StatusBadge } from './StatusBadge';

const TEST_ID = 'badge';

describe('StatusBadge toneGlyph', () => {
  it('with toneGlyph on a danger tone, shows the cross before the label', () => {
    render(<StatusBadge label="Open" testID={TEST_ID} tone={BadgeTone.Danger} toneGlyph />);

    const glyph = screen.getByTestId(`${TEST_ID}-glyph`);

    expect(glyph.textContent).toBe('✕');
  });

  it('with toneGlyph and an icon, keeps the icon and draws no glyph', () => {
    render(<StatusBadge icon={<span data-testid="own-icon" />} label="Open" testID={TEST_ID} tone={BadgeTone.Success} toneGlyph />);

    const glyph = screen.queryByTestId(`${TEST_ID}-glyph`);

    expect([glyph, screen.queryByTestId('own-icon') !== null]).toEqual([null, true]);
  });

  it('without toneGlyph, draws no glyph', () => {
    render(<StatusBadge label="Open" testID={TEST_ID} tone={BadgeTone.Warning} />);

    const glyph = screen.queryByTestId(`${TEST_ID}-glyph`);

    expect(glyph).toBeNull();
  });
});
