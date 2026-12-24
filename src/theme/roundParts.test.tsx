import React from 'react';

import { render, screen } from '@testing-library/react';

import { SectionCard } from '../SectionCard/SectionCard';
import { StackedFact } from '../StackedFact/StackedFact';
import { StepTrack } from '../StepTrack/StepTrack';
import { StepTrackState } from '../StepTrack/StepTrackState';
import { TimeRailRow } from '../TimeRailRow/TimeRailRow';

const css = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));
const parentCss = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID).parentElement as HTMLElement);

describe('SectionCard heading', () => {
  it('with no heading, keeps the padded card and the plain title row', () => {
    render(<SectionCard testID="card" title="Card"><span /></SectionCard>);

    const box = [css('card').paddingTop, css('card').gap];

    expect(box).toEqual(['16px', '12px']);
    expect(screen.queryByTestId('card-icon')).toBeNull();
  });

  it('with a band, fills the title row and moves the padding to the body', () => {
    render(<SectionCard heading={{ band: { ground: 'rgb(1, 2, 3)', ink: 'rgb(9, 9, 9)' } }} testID="card" title="Card"><span data-testid="child" /></SectionCard>);

    const drawn = [css('card').paddingTop, parentCss('card-title').backgroundColor, css('card-title').color, parentCss('child').paddingTop];

    expect(drawn).toEqual(['0px', 'rgb(1, 2, 3)', 'rgb(9, 9, 9)', '16px']);
  });

  it('with an icon and a colour, shows the icon before the coloured title', () => {
    render(<SectionCard heading={{ color: 'rgb(7, 7, 7)', icon: <span /> }} testID="card" title="Next"><span /></SectionCard>);

    const next = screen.getByTestId('card-icon').nextElementSibling;

    expect(next).toBe(screen.getByTestId('card-title'));
    expect(css('card-title').color).toBe('rgb(7, 7, 7)');
  });

  it('with no title and no padding, draws only the rows to the edge', () => {
    render(<SectionCard look={{ padding: 'none' }} testID="card"><span /></SectionCard>);

    const drawn = [screen.queryByRole('heading'), screen.getByTestId('card').children.length, css('card').paddingTop];

    expect(drawn).toEqual([null, 1, '0px']);
  });
});

describe('StackedFact look', () => {
  it.each([
    [undefined, ['11px', '600', 'uppercase']],
    ['sentence', ['13px', '400', 'none']],
  ] as const)('with look %s, draws the label as %j', (look, expected) => {
    render(<StackedFact label="Licence" look={look} testID="fact" value="ML" />);

    const label = [css('fact-label').fontSize, css('fact-label').fontWeight, css('fact-label').textTransform];

    expect(label).toEqual(expected);
  });
});

describe('TimeRailRow look', () => {
  it.each([
    [undefined, ['10px', '8px', '0px', '13px']],
    ['tight', ['0px', '0px', '22px', '14px']],
    ['entry', ['6px', '14px', '54px', '14px']],
  ] as const)('with look %s, draws the row and time at %j', (look, expected) => {
    render(<TimeRailRow look={look} rail={null} testID="row" time="09:12"><span /></TimeRailRow>);

    const row = [css('row').paddingTop, css('row').paddingLeft, css('row').minHeight, css('row-time').fontSize];

    expect(row).toEqual(expected);
  });

  it('when divided, draws a line above the row', () => {
    render(<TimeRailRow divided look="entry" rail={null} testID="row" time="09:12"><span /></TimeRailRow>);

    const line = css('row').borderTopWidth;

    expect(line).toBe('1px');
  });
});

describe('StepTrack look', () => {
  const icon = (color: string): React.ReactElement => <span data-testid="icon" style={{ color }} />;
  const STEP = { key: 'a', label: 'Checks', state: StepTrackState.Failed, stateText: 'held', icon, detail: 'Held at 09:12' };
  const TONES = { [StepTrackState.Failed]: { mark: 'rgb(8, 8, 8)', ring: 'rgb(6, 6, 6)' } };
  const ringOf = (): string => css('track-step-a-ring').borderTopLeftRadius;

  it('with no look, keeps the one-line track without rings', () => {
    render(<StepTrack label="Steps" steps={[STEP]} testID="track" />);

    const text = screen.getByTestId('track-step-a').textContent;

    expect(text).toBe('\u2715Checks, held');
    expect(screen.queryByTestId('icon')).toBeNull();
  });

  it('with a filled ring look, fills the ring and the mark with the state tone', () => {
    render(<StepTrack label="Steps" look={{ filled: true, tones: TONES }} steps={[STEP]} testID="track" />);

    const drawn = [ringOf(), css('track-step-a-ring').backgroundColor, css('track-step-a-mark').backgroundColor, screen.getByTestId('track-step-a-detail').textContent];

    expect(drawn).toEqual(['21px', 'rgb(6, 6, 6)', 'rgb(8, 8, 8)', 'Held at 09:12']);
  });

  it('with a tile look, outlines a square tile and draws the icon in the tone', () => {
    render(<StepTrack label="Steps" look={{ shape: 'tile', tones: TONES }} steps={[STEP]} testID="track" />);

    const drawn = [ringOf(), css('track-step-a-ring').borderTopColor, css('icon').color];

    expect(drawn).toEqual(['4px', 'rgba(6,6,6,1.00)', 'rgb(6, 6, 6)']);
  });

  it('with an icon look and a current step, still names it as the current step', () => {
    render(<StepTrack label="Steps" look={{}} steps={[{ ...STEP, state: StepTrackState.Current }]} testID="track" />);

    const current = screen.getByRole('listitem').getAttribute('aria-current');

    expect(current).toBe('step');
  });
});
