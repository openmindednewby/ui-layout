import { render, screen } from '@testing-library/react';

import { Capsule } from './Capsule';
import { CapsuleSize } from './CapsuleSize';
import { CapsuleTone } from './CapsuleTone';

const TEST_ID = 'cap';

const draw = (props: { tone?: CapsuleTone; selected?: boolean; size?: CapsuleSize; icon?: React.ReactNode }): void => {
  render(<Capsule accessibilityHint="hint" accessibilityLabel="a11y" label="Standard KYC" testID={TEST_ID} {...props} />);
};

describe('Capsule', () => {
  it('with the neutral tone, draws no tone icon', () => {
    const tone = CapsuleTone.Neutral;

    draw({ tone });

    expect(screen.queryByTestId(`${TEST_ID}-icon`)).toBeNull();
  });

  it.each([
    [CapsuleTone.Good, '✓'],
    [CapsuleTone.Bad, '✕'],
    [CapsuleTone.Warn, '◷'],
  ])('with the %s tone, draws its glyph before the label', (tone, glyph) => {
    const props = { tone };

    draw(props);

    expect(screen.getByTestId(`${TEST_ID}-icon`).textContent).toBe(glyph);
  });

  it('with the info tone, draws a filled dot', () => {
    const tone = CapsuleTone.Info;

    draw({ tone });

    expect(screen.getByTestId(`${TEST_ID}-icon-dot`)).toBeTruthy();
  });

  it('when selected, draws the tick, semibold text and reports the selected state', () => {
    const selected = true;

    draw({ selected, tone: CapsuleTone.Bad });

    expect({ icon: screen.getByTestId(`${TEST_ID}-icon`).textContent, weight: getComputedStyle(screen.getByTestId(`${TEST_ID}-label`)).fontWeight, selected: screen.getByTestId(TEST_ID).getAttribute('aria-selected') }).toEqual({ icon: '✓', weight: '600', selected: 'true' });
  });

  it('with an icon slot, draws the given icon instead of the tone glyph', () => {
    const icon = <span data-testid="own-icon" />;

    draw({ icon, tone: CapsuleTone.Good });

    expect({ own: screen.queryByTestId('own-icon') !== null, glyph: screen.queryByTestId(`${TEST_ID}-icon`) }).toEqual({ own: true, glyph: null });
  });

  it.each([
    [CapsuleSize.Sm, { font: '11px', minHeight: '22px', padding: '8px', gap: '5px' }],
    [CapsuleSize.Md, { font: '13px', minHeight: '28px', padding: '10px', gap: '6px' }],
  ])('with size %s, uses its text size, height, padding and gap', (size, expected) => {
    const props = { size };

    draw(props);

    const box = getComputedStyle(screen.getByTestId(TEST_ID));
    expect({ font: getComputedStyle(screen.getByTestId(`${TEST_ID}-label`)).fontSize, minHeight: box.minHeight, padding: box.paddingLeft, gap: box.columnGap || box.gap }).toEqual(expected);
  });
});
