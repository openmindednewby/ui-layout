import React from 'react';

import { View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { AttemptStrip } from './AttemptStrip';

jest.mock('@dloizides/ui-feedback', () => ({ useUi: () => ({ theme: { colors: {} } }) }));
jest.mock('./attemptCardPaint', () => ({ attemptCardPaint: () => ({}) }));

const HINT = 'Each card is one attempt';
const ITEMS = [{ key: 'first', title: 'First', when: 'Today', summary: 'Done' }];

const stripHint = (accessibilityHint?: string): unknown => {
  let tree: TestRenderer.ReactTestRenderer | undefined;
  act(() => {
    tree = TestRenderer.create(<AttemptStrip accessibilityHint={accessibilityHint} accessibilityLabel="Attempts" items={ITEMS} testID="strip" />);
  });
  return tree?.root.findAll((node) => node.type === View && node.props.testID === 'strip')[0]?.props.accessibilityHint;
};

describe('AttemptStrip', () => {
  it('with an accessibilityHint, passes it to the list view', () => {
    const hint = HINT;

    const rendered = stripHint(hint);

    expect(rendered).toBe(HINT);
  });

  it('without an accessibilityHint, leaves the list view hint unset', () => {
    const hint = undefined;

    const rendered = stripHint(hint);

    expect(rendered).toBeUndefined();
  });
});
