import React from 'react';

import { render, screen } from '@testing-library/react';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { SectionCard } from '../SectionCard/SectionCard';
import { StepTrack } from '../StepTrack/StepTrack';
import { StepTrackState } from '../StepTrack/StepTrackState';

jest.mock('react-native-svg', () => ({ __esModule: true, default: ({ children }: { children?: unknown }) => <svg>{children as never}</svg>, Path: ({ d }: { d: string }) => <path d={d} /> }));

const ROW = { surface: 'red', border: 'red', edge: 'red', text: 'red', muted: 'red' };
const css = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));
const rowBox = (height: number | undefined, wide = true, onPress?: () => void): string[] => {
  const row = <FlowCheckRow key="a" colors={ROW} status={null} testID="row" title="Stock" onPress={onPress} />;
  render(<FlowChart colors={{ line: 'red', path: 'red' }} look={{ row: { height } }} result={<span />} steps={[row]} testID="flow" wide={wide} />);
  return [css('row').minHeight, css('row').paddingTop, css('row-head').minHeight, css('row').alignContent];
};

describe('FlowCheckRow height look', () => {
  it('with a height on a wide chart, draws the row at that height with its line in the middle', () => {
    const box = rowBox(38);

    expect(box).toEqual(['38px', '0px', '0px', 'center']);
  });

  it.each([
    ['no height', undefined, true, undefined],
    ['a height on a narrow chart', 38, false, undefined],
    ['a height on a pressable row', 38, true, () => undefined],
  ] as const)('with %s, keeps the default box', (_name, height, wide, onPress) => {
    const box = rowBox(height, wide, onPress);

    expect(box).toEqual(['0px', '4px', '32px', 'flex-start']);
  });
});

describe('SectionCard spacing', () => {
  const card = (props: Partial<React.ComponentProps<typeof SectionCard>>): void => {
    render(<SectionCard testID="card" title="Card" {...props}><span data-testid="child" /></SectionCard>);
  };
  const boxOf = (style: CSSStyleDeclaration): string[] => [style.gap, style.paddingTop, style.paddingLeft];

  it('with neither gap nor paddingY, keeps 12, 16 and a 700 title', () => {
    card({});

    const box = [...boxOf(css('card')), css('card-title').fontWeight];

    expect(box).toEqual(['12px', '16px', '16px', '700']);
  });

  it('with a gap, a paddingY and a title weight, draws them and keeps the side padding', () => {
    card({ heading: { weight: '600' }, look: { gap: 8, paddingY: 13 } });

    const box = [...boxOf(css('card')), css('card-title').fontWeight];

    expect(box).toEqual(['8px', '13px', '16px', '600']);
  });

  it('with a band, puts the gap and paddingY on the body and none on the card', () => {
    card({ heading: { band: { ground: 'red', ink: 'white' } }, look: { gap: 8, paddingY: 13 } });

    const body = getComputedStyle(screen.getByTestId('child').parentElement as HTMLElement);

    expect(boxOf(body)).toEqual(['8px', '13px', '16px']);
    expect(boxOf(css('card'))).toEqual(['0px', '0px', '0px']);
  });
});

describe('StepTrack icon spacing', () => {
  it.each([
    [true, ['-9px', '-7px']],
    [false, ['-7px', '-5px']],
  ])('with filled %s, sets the mark at %j and the words 12 px from the icon', (filled, expected) => {
    render(<StepTrack label="Steps" look={{ filled }} steps={[{ key: 'a', label: 'Checks', state: StepTrackState.Done, stateText: 'done' }]} testID="track" />);

    const offset = [css('track-step-a-mark').right, css('track-step-a-mark').bottom];

    expect(offset).toEqual(expected);
    expect(css('track-step-a').columnGap).toBe('12px');
  });
});
