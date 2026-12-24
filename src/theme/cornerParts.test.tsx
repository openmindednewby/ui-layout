import React from 'react';

import { Text } from 'react-native';

import { UiThemeOverride, type ThemeCorners, type UiTheme } from '@dloizides/ui-feedback';
import { render, screen } from '@testing-library/react';

import { ActionCard } from '../ActionCard/ActionCard';
import { FactCard } from '../FactCard/FactCard';
import { RunHistoryRow } from '../FilesNotesHistory/RunHistoryRow';
import { Modal } from '../Modal/Modal';
import { RecordActionButton } from '../RecordHeader/RecordActionButton';
import { StatTile } from '../StatTile/StatTile';

jest.mock('react-native-svg', () => ({ __esModule: true, default: () => null, Svg: () => null, Path: () => null }));

const RADII: ThemeCorners = { card: 20, control: 999 };
const byId = (): Element => screen.getByTestId('part');
const noop = (): void => undefined;

const PARTS: ReadonlyArray<readonly [string, React.ReactElement, () => Element | null, string, string]> = [
  ['RunHistoryRow', <RunHistoryRow key="r" testID="part" title="Runs" />, byId, '8px', '20px'],
  ['ActionCard', <ActionCard key="a" head={<Text>Head</Text>} testID="part" />, byId, '12px', '20px'],
  ['StatTile', <StatTile key="s" label="Open" testID="part" value="3" />, byId, '12px', '20px'],
  ['FactCard', <FactCard key="f" testID="part" title="Facts"><Text>x</Text></FactCard>, () => byId().lastElementChild, '12px', '20px'],
  ['Modal', <Modal key="m" visible testID="part" title="Edit" onClose={noop}><Text>x</Text></Modal>, byId, '12px', '20px'],
  ['RecordActionButton', <RecordActionButton key="b" hint="h" label="Edit" testID="part" onPress={noop} />, byId, '8px', '999px'],
];

const cornerIn = (part: React.ReactElement, find: () => Element | null, radii?: ThemeCorners): string => {
  render(<UiThemeOverride map={(theme: UiTheme): UiTheme => ({ ...theme, radii })}>{part}</UiThemeOverride>);
  return getComputedStyle(find() as Element).borderTopLeftRadius;
};

describe('theme corners per part', () => {
  it.each(PARTS)('%s with no corners in the theme, keeps its own', (_name, part, find, own) => {
    const corner = cornerIn(part, find);

    expect(corner).toBe(own);
  });

  it.each(PARTS)('%s with corners in the theme, takes the corner of its role', (_name, part, find, _own, themed) => {
    const corner = cornerIn(part, find, RADII);

    expect(corner).toBe(themed);
  });
});
