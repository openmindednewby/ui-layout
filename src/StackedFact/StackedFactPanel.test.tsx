import { render, screen } from '@testing-library/react';

import { StackedFactPanel } from './StackedFactPanel';

let mockWidth = 1280;

jest.mock('react-native-web', () => {
  const actual = jest.requireActual('react-native-web');
  return { ...actual, useWindowDimensions: () => ({ width: mockWidth, height: 800, scale: 1, fontScale: 1 }) };
});

const KEYS = ['score', 'type', 'country', 'list', 'flags'];
const FACTS = KEYS.map((key) => ({ key, label: key, value: key }));
const styleOf = (testId: string): CSSStyleDeclaration => window.getComputedStyle(screen.getByTestId(testId));

describe('StackedFactPanel', () => {
  it('at 1280 with five facts, keeps the strip on one line and shares its width across every fact', () => {
    mockWidth = 1280;
    render(<StackedFactPanel factTestIdPrefix="fact-" facts={FACTS} testID="panel" />);

    const layout = [styleOf('panel-facts').flexWrap, ...KEYS.map((key) => styleOf(`fact-${key}`).minWidth)];

    expect(layout).toEqual(['nowrap', '0px', '0px', '0px', '0px', '0px']);
  });

  it('at 390, lets the strip wrap with each fact keeping its minimum width', () => {
    mockWidth = 390;
    render(<StackedFactPanel factTestIdPrefix="fact-" facts={FACTS} testID="panel" />);

    const layout = [styleOf('panel-facts').flexWrap, styleOf('fact-score').minWidth];

    expect(layout).toEqual(['wrap', '96px']);
  });

  it('with a trailing fact, pushes it to the end of the actions row', () => {
    mockWidth = 1280;
    render(<StackedFactPanel factTestIdPrefix="fact-" facts={FACTS} testID="panel" trailing={[{ key: 'decision', label: 'decision', value: <span /> }]} />);

    const margin = window.getComputedStyle(screen.getByTestId('fact-decision').parentElement as HTMLElement).marginLeft;

    expect(margin).toBe('auto');
  });

  it('at 390 with an action and a trailing fact, gives each a full line', () => {
    mockWidth = 390;
    render(<StackedFactPanel actions={[{ key: 'record', label: 'record', value: 'r' }]} factTestIdPrefix="fact-" facts={FACTS} testID="panel" trailing={[{ key: 'decision', label: 'decision', value: <span /> }]} />);

    const layout = [styleOf('fact-record').flexBasis, window.getComputedStyle(screen.getByTestId('fact-decision').parentElement as HTMLElement).width];

    expect(layout).toEqual(['100%', '100%']);
  });

  it('at 360 with a trailing fact, sizes it to its content so its label stays inside it', () => {
    mockWidth = 360;
    render(<StackedFactPanel factTestIdPrefix="fact-" facts={FACTS} testID="panel" trailing={[{ key: 'decision', label: 'decision', value: <span /> }]} />);

    const sizing = [styleOf('fact-decision').flexBasis, styleOf('fact-decision').flexGrow];

    expect(sizing).toEqual(['auto', '0']);
  });
});
