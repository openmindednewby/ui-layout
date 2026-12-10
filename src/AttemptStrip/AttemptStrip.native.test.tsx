import React from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';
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

const renderStrip = (): TestRenderer.ReactTestRenderer => {
  let tree: TestRenderer.ReactTestRenderer | undefined;
  act(() => {
    tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={ITEMS} testID="strip" />);
  });
  if (tree === undefined) throw new Error('not rendered');
  return tree;
};

describe('AttemptStrip', () => {
  it('with cards wider than the strip, places them in a horizontal scroller', () => {
    const tree = renderStrip();

    const scroller = tree.root.findByType(ScrollView);

    expect(scroller.props.horizontal).toBe(true);
    expect(scroller.findAll((node) => node.type === View && node.props.testID === 'strip-first')).toHaveLength(1);
  });

  it('with any number of cards, keeps each card at least 148 px and never shrinks it', () => {
    const tree = renderStrip();

    const card = StyleSheet.flatten(tree.root.findAll((node) => node.type === View && node.props.testID === 'strip-first')[0]?.props.style);

    expect(card).toMatchObject({ flexGrow: 1, flexShrink: 0, minWidth: 148 });
  });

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
