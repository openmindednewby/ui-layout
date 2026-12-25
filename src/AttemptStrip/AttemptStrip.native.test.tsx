import React from 'react';

import { ScrollView, StyleSheet, View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { AttemptStrip } from './AttemptStrip';

jest.mock('@dloizides/ui-feedback', () => ({ ...jest.requireActual('@dloizides/ui-feedback'), useUi: () => ({ theme: { colors: {} } }) }));
const mockPressPaint = jest.fn((_theme: unknown, _press: unknown) => ({}));
jest.mock('./attemptCardPaint', () => ({ attemptCardPaint: () => ({}), attemptCardPressPaint: (theme: unknown, press: unknown) => mockPressPaint(theme, press) }));

const HINT = 'Each card is one attempt';
const ITEMS = [{ key: 'first', title: 'First', when: 'Today', summary: 'Done' }];

const stripHint = (accessibilityHint?: string): unknown => {
  let tree: TestRenderer.ReactTestRenderer | undefined;
  act(() => {
    tree = TestRenderer.create(<AttemptStrip accessibilityHint={accessibilityHint} accessibilityLabel="Attempts" items={ITEMS} testID="strip" />);
  });
  return tree?.root.findAll((node) => node.type === View && node.props.testID === 'strip')[0]?.props.accessibilityHint;
};

const buttonsOf = (tree?: TestRenderer.ReactTestRenderer): TestRenderer.ReactTestInstance[] => tree?.root.findAll((node) => node.props.testID === 'strip-first' && node.props.accessibilityRole === 'button' && typeof node.props.onPress === 'function', { deep: true }).slice(0, 1) ?? [];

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

  it('with an onPress on a card, runs it when the card is pressed', () => {
    const onPress = jest.fn();
    let tree: TestRenderer.ReactTestRenderer | undefined;
    act(() => {
      tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={[{ ...ITEMS[0], onPress }]} testID="strip" />);
    });

    act(() => { buttonsOf(tree)[0]?.props.onPress(); });

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with a selected pressable card, reports it selected to assistive tech', () => {
    let tree: TestRenderer.ReactTestRenderer | undefined;

    act(() => {
      tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" cardHint={HINT} items={[{ ...ITEMS[0], onPress: jest.fn(), selected: true }]} testID="strip" />);
    });

    expect(buttonsOf(tree)[0]?.props).toMatchObject({ accessibilityHint: HINT, accessibilityRole: 'button', accessibilityState: { selected: true }, 'aria-pressed': true });
  });

  it('without an onPress, renders no pressable card', () => {
    const tree = renderStrip();

    const pressables = buttonsOf(tree);

    expect(pressables).toHaveLength(0);
  });

  it('with a selectedRingColor, hands it to the selected card paint as the ring', () => {
    let tree: TestRenderer.ReactTestRenderer | undefined;
    act(() => {
      tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={[{ ...ITEMS[0], onPress: jest.fn(), selected: true }]} selectedRingColor="ring" testID="strip" />);
    });

    StyleSheet.flatten(buttonsOf(tree)[0]?.props.style({ pressed: false, hovered: false }));

    expect(mockPressPaint).toHaveBeenLastCalledWith(expect.anything(), { selected: true, hovered: false, ringColor: 'ring' });
  });

  it('without a selectedRingColor, leaves the ring to the theme default', () => {
    let tree: TestRenderer.ReactTestRenderer | undefined;
    act(() => {
      tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={[{ ...ITEMS[0], onPress: jest.fn(), selected: true }]} testID="strip" />);
    });

    StyleSheet.flatten(buttonsOf(tree)[0]?.props.style({ pressed: false, hovered: false }));

    expect(mockPressPaint).toHaveBeenLastCalledWith(expect.anything(), { selected: true, hovered: false, ringColor: undefined });
  });
});
