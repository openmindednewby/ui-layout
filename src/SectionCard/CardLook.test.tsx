import { Text } from 'react-native';

import { render, screen } from '@testing-library/react';

import { FilesNotesHistory } from '../FilesNotesHistory/FilesNotesHistory';
import { RunHistoryRow } from '../FilesNotesHistory/RunHistoryRow';
import { SectionCard } from './SectionCard';
import type { CardLook } from './CardLook';

const SNUG: CardLook = { radius: 'lg', padding: 'snug', titleSize: 'sm' };

const boxOf = (testID: string): { radius: string; padding: string } => {
  const style = getComputedStyle(screen.getByTestId(testID));
  return { radius: style.borderTopLeftRadius, padding: style.paddingTop };
};

describe('SectionCard look', () => {
  it('with no look, keeps the 8 px radius, 16 px padding and 15 px title', () => {
    render(<SectionCard testID="card" title="Files"><Text>x</Text></SectionCard>);

    const look = { ...boxOf('card'), title: getComputedStyle(screen.getByTestId('card-title')).fontSize };

    expect(look).toEqual({ radius: '8px', padding: '16px', title: '15px' });
  });

  it('with radius lg, padding snug and titleSize sm, draws 12 px, 14 px and a 14 px title', () => {
    render(<SectionCard look={SNUG} testID="card" title="Files"><Text>x</Text></SectionCard>);

    const look = { ...boxOf('card'), title: getComputedStyle(screen.getByTestId('card-title')).fontSize };

    expect(look).toEqual({ radius: '12px', padding: '14px', title: '14px' });
  });

  it('with only a radius, keeps the default padding', () => {
    render(<SectionCard look={{ radius: 'lg' }} testID="card" title="Files"><Text>x</Text></SectionCard>);

    const box = boxOf('card');

    expect(box).toEqual({ radius: '12px', padding: '16px' });
  });
});

const fillOf = (testID: string): string => getComputedStyle(screen.getByTestId(testID)).backgroundColor;

describe('SectionCard surface', () => {
  it('with no surface, fills with the theme surface colour', () => {
    render(<SectionCard testID="card" title="Files"><Text>x</Text></SectionCard>);

    const fill = fillOf('card');

    expect(fill).toBe('rgb(247, 247, 247)');
  });

  it('with surface elevated, fills with the theme elevated surface colour', () => {
    render(<SectionCard look={{ surface: 'elevated' }} testID="card" title="Files"><Text>x</Text></SectionCard>);

    const fill = fillOf('card');

    expect(fill).toBe('rgb(255, 255, 255)');
  });

  it('with surface elevated inside a block look, the cards inside take it', () => {
    render(<FilesNotesHistory files={<SectionCard testID="files" title="Files"><Text>f</Text></SectionCard>} look={{ surface: 'elevated' }} notes={<Text>n</Text>} testID="fnh" />);

    const fill = fillOf('files');

    expect(fill).toBe('rgb(255, 255, 255)');
  });

  it('with surface background, fills with the theme background colour', () => {
    render(<RunHistoryRow look={{ surface: 'background' }} testID="runs" title="History: 1 run" />);

    const fill = fillOf('runs');

    expect(fill).toBe('rgb(255, 255, 255)');
  });

  it('with only a surface, keeps the default radius and padding', () => {
    render(<SectionCard look={{ surface: 'elevated' }} testID="card" title="Files"><Text>x</Text></SectionCard>);

    const box = boxOf('card');

    expect(box).toEqual({ radius: '8px', padding: '16px' });
  });
});

describe('RunHistoryRow look', () => {
  it('with no look, keeps the 8 px radius and 16 px padding', () => {
    render(<RunHistoryRow testID="runs" title="History: 1 run" />);

    const box = boxOf('runs');

    expect(box).toEqual({ radius: '8px', padding: '16px' });
  });

  it('with radius lg and padding snug, draws 12 px and 14 px', () => {
    render(<RunHistoryRow look={SNUG} testID="runs" title="History: 1 run" />);

    const box = boxOf('runs');

    expect(box).toEqual({ radius: '12px', padding: '14px' });
  });
});

describe('FilesNotesHistory look', () => {
  it('with a look, hands it to the cards inside', () => {
    render(<FilesNotesHistory files={<SectionCard testID="files" title="Files"><Text>f</Text></SectionCard>} history={<RunHistoryRow testID="runs" title="h" />} look={SNUG} notes={<Text>n</Text>} testID="fnh" />);

    const boxes = [boxOf('files'), boxOf('runs')];

    expect(boxes).toEqual([{ radius: '12px', padding: '14px' }, { radius: '12px', padding: '14px' }]);
  });

  it('with a card look inside a block look, the card look wins', () => {
    render(<FilesNotesHistory files={<SectionCard look={{ radius: 'md' }} testID="files" title="Files"><Text>f</Text></SectionCard>} look={SNUG} notes={<Text>n</Text>} testID="fnh" />);

    const box = boxOf('files');

    expect(box).toEqual({ radius: '8px', padding: '16px' });
  });
});
