import { ScrollView, StyleSheet, View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { AttemptStrip } from './AttemptStrip';

jest.mock('@dloizides/ui-feedback', () => ({ ...jest.requireActual('@dloizides/ui-feedback'), useUi: () => ({ theme: { colors: { surface: 'surface' } } }) }));
jest.mock('./attemptCardPaint', () => ({ attemptCardPaint: () => ({}), attemptCardPressPaint: () => ({}) }));

const ITEMS = ['first', 'second', 'third'].map((key) => ({ key, title: key, when: 'Today', summary: 'Done' }));

const renderAtWidth = (width: number): TestRenderer.ReactTestRenderer => {
  let tree: TestRenderer.ReactTestRenderer | undefined;
  act(() => {
    tree = TestRenderer.create(<AttemptStrip accessibilityLabel="Attempts" items={ITEMS} testID="strip" />);
  });
  if (tree === undefined) throw new Error('not rendered');
  const scroller = tree.root.findByType(ScrollView);
  act(() => {
    scroller.props.onLayout({ nativeEvent: { layout: { width, height: 80, x: 0, y: 0 } } });
    scroller.props.onContentSizeChange(ITEMS.length * 148 + 16, 80);
  });
  return tree;
};

const fadesOf = (tree: TestRenderer.ReactTestRenderer, edge: string): number => tree.root.findAll((node) => node.type === View && node.props.testID === `strip-fade-${edge}`).length;

describe('AttemptStrip scroll cue', () => {
  it('at a 328 px phone width, sizes the first card so part of the next card shows', () => {
    const tree = renderAtWidth(328);

    const card = StyleSheet.flatten(tree.root.findAll((node) => node.type === View && node.props.testID === 'strip-first')[0]?.props.style);

    expect(card).toMatchObject({ width: 280, flexGrow: 0 });
  });

  it('at a 328 px phone width, fades the end edge and not the start edge', () => {
    const tree = renderAtWidth(328);

    const fades = { start: fadesOf(tree, 'start'), end: fadesOf(tree, 'end') };

    expect(fades).toEqual({ start: 0, end: 1 });
  });

  it('at a desktop width where every card fits, shows no fade', () => {
    const tree = renderAtWidth(1200);

    const fades = fadesOf(tree, 'start') + fadesOf(tree, 'end');

    expect(fades).toBe(0);
  });
});
