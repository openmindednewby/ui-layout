import React from 'react';

import { Pressable, Text } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { AttemptStrip } from './AttemptStrip';

import type { ReactTestInstance } from 'react-test-renderer';

jest.mock('@dloizides/ui-feedback', () => ({ ...jest.requireActual('@dloizides/ui-feedback'), useUi: () => ({ theme: { colors: {} } }) }));
jest.mock('./attemptCardPaint', () => ({ attemptCardPaint: () => ({}), attemptCardPressPaint: () => ({}) }));

const FOOTER = <Pressable accessibilityRole="button" testID="foot" onPress={jest.fn()}><Text>Toggle</Text></Pressable>;

const renderWithFooter = (onPress: () => void): TestRenderer.ReactTestRenderer => {
  let tree: TestRenderer.ReactTestRenderer | undefined;
  act(() => {
    tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={[{ key: 'first', title: 'First', when: 'Today', summary: 'Done', footer: FOOTER, onPress }]} testID="strip" />);
  });
  if (tree === undefined) throw new Error('not rendered');
  return tree;
};

const isButton = (node: ReactTestInstance): boolean => node.props.accessibilityRole === 'button';

const nestedButtons = (tree: TestRenderer.ReactTestRenderer): ReactTestInstance[] =>
  tree.root.findAll(isButton).flatMap((outer) => outer.findAll((inner) => isButton(inner) && inner.props.testID !== outer.props.testID));

describe('AttemptStrip footer', () => {
  it('with a pressable card and a footer button, renders no button inside a button', () => {
    const tree = renderWithFooter(jest.fn());

    const nested = nestedButtons(tree);

    expect(nested).toHaveLength(0);
  });

  it('with a pressable card and a footer, keeps the footer inside the card frame', () => {
    const tree = renderWithFooter(jest.fn());

    const card = tree.root.find((node) => node.props.testID === 'strip-first-card');

    expect(card.findAll((node) => node.props.testID === 'foot').length).toBeGreaterThan(0);
  });

  it('with a pressable card and a footer, runs the card onPress when the card is pressed', () => {
    const onPress = jest.fn();
    const tree = renderWithFooter(onPress);
    const card = tree.root.findAll((node) => node.props.testID === 'strip-first' && isButton(node) && typeof node.props.onPress === 'function')[0];

    act(() => { card?.props.onPress(); });

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
