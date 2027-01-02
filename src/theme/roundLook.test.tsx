import React from 'react';

import { Text as PlainText } from 'react-native';

import { UiProvider, useUi } from '@dloizides/ui-feedback';
import { render, screen } from '@testing-library/react';

import { FlowChart } from '../FlowStep/FlowChart';
import { FlowCheckRow } from '../FlowStep/FlowCheckRow';
import { FlowResultCard } from '../FlowStep/FlowResultCard';
import { SectionCard } from '../SectionCard/SectionCard';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { WidgetCard } from '../WidgetCard/WidgetCard';
import type { FlowChartLook } from '../FlowStep/flowRowLook';
import type { FlowResultCardLook } from '../FlowStep/FlowResultCard';

jest.mock('react-native-svg', () => ({ __esModule: true, default: ({ children }: { children?: unknown }) => <svg>{children as never}</svg>, Path: ({ d }: { d: string }) => <path d={d} /> }));

const RADII = { card: 20, panel: 16, row: 12, control: 999, badge: 999 };
const ROW = { surface: 'rgb(1, 1, 1)', border: 'rgb(2, 2, 2)', edge: 'rgb(3, 3, 3)', text: 'rgb(4, 4, 4)', muted: 'rgb(5, 5, 5)' };
const css = (testID: string): CSSStyleDeclaration => getComputedStyle(screen.getByTestId(testID));

const Themed = ({ extra, children }: { extra: object; children: React.ReactNode }): React.ReactElement => {
  const { t, theme } = useUi();
  return <UiProvider t={t} theme={{ ...theme, ...extra }}>{children}</UiProvider>;
};
const themed = (extra: object, children: React.ReactNode): React.ReactElement => <Themed extra={extra}>{children}</Themed>;
const flow = (look?: FlowChartLook, resultLook?: FlowResultCardLook, wide = true): React.ReactElement => (
  <FlowChart
    colors={{ line: 'red', path: 'blue' }}
    look={look}
    result={<FlowResultCard actions={<span />} colors={ROW} label={resultLook === undefined ? 'Result' : undefined} look={resultLook} reason="Why" testID="result" title="Held" />}
    steps={[<FlowCheckRow key="a" colors={ROW} meta="Expired" status={<span data-testid="status" />} testID="row" title="Licence" />]}
    testID="flow"
    wide={wide}
  />
);
const allParts = (
  <>
    <SectionCard testID="card" title="Card"><span /></SectionCard>
    <WidgetCard testID="widget" title="Widget"><span /></WidgetCard>
    <StatusBadge label="Held" testID="badge" />
    {flow()}
  </>
);
const cornersOf = (): string[] => ['card', 'widget', 'badge', 'row', 'result'].map((id) => css(id).borderTopLeftRadius);
const stepGap = (): string => getComputedStyle(screen.getByTestId('flow-step').parentElement as HTMLElement).gap;

describe('theme corners', () => {
  it('with no corners in the theme, every part keeps its own', () => {
    render(allParts);

    const corners = cornersOf();

    expect(corners).toEqual(['8px', '12px', '999px', '8px', '10px']);
  });

  it('with corners in the theme, each part takes the corner of its role', () => {
    render(themed({ radii: RADII }, allParts));

    const corners = cornersOf();

    expect(corners).toEqual(['20px', '20px', '999px', '12px', '16px']);
  });

  it('with a card look radius, the look wins over the theme', () => {
    render(themed({ radii: RADII }, <SectionCard look={{ radius: 'lg' }} testID="card" title="Card"><span /></SectionCard>));

    const corner = css('card').borderTopLeftRadius;

    expect(corner).toBe('12px');
  });
});

describe('theme text font', () => {
  it('with no text font, a part draws text in the same font as plain text', () => {
    render(<><StatusBadge label="Held" testID="badge" /><PlainText testID="plain">x</PlainText></>);

    const fonts = [getComputedStyle(screen.getByText('Held')).fontFamily, css('plain').fontFamily];

    expect(fonts[0]).toBe(fonts[1]);
  });

  it('with a text font, a part draws its text in it', () => {
    render(themed({ typography: { textFont: 'Theme Font' } }, <StatusBadge label="Held" testID="badge" />));

    const font = getComputedStyle(screen.getByText('Held')).fontFamily;

    expect(font).toContain('Theme Font');
  });
});

describe('FlowChart look', () => {
  it('with no look, keeps the title first, the thick edge, the 12 px detail and the 6 px gap', () => {
    render(flow());

    const drawn = [css('row').borderLeftWidth, css('row-meta').fontSize, css('row-main').flexBasis, stepGap()];

    expect(drawn).toEqual(['4px', '12px', '200px', '6px']);
    expect(screen.getByTestId('row-head').lastElementChild).toBe(screen.getByTestId('status'));
  });

  it('with a look, puts the icon first in fixed columns with an even border and the asked gap', () => {
    render(flow({ stepGap: 8, row: { detailSize: 'md', evenBorder: true, statusFirst: true, titleWidth: 180 } }));

    const drawn = [css('row').borderLeftWidth, css('row-meta').fontSize, css('row-main').flexBasis, stepGap()];

    expect(drawn).toEqual(['1px', '14px', '180px', '8px']);
    expect(screen.getByTestId('row-head').firstElementChild).toBe(screen.getByTestId('status'));
  });

  it('with a title width on a narrow chart, lets the title column shrink as before', () => {
    render(flow({ row: { titleWidth: 180 } }, undefined, false));

    const basis = [css('row-main').flexBasis, css('row-main').flexShrink];

    expect(basis).toEqual(['200px', '1']);
  });
});

describe('FlowResultCard look', () => {
  it('with no look, keeps the label, the 14 px title and the inline actions', () => {
    render(flow());

    const drawn = [getComputedStyle(screen.getByText('Held')).fontSize, css('result-reason').fontSize, css('result-actions').flexDirection, css('result-actions').marginTop];

    expect(drawn).toEqual(['14px', '12px', 'row', '0px']);
    expect(screen.getByTestId('result').firstElementChild?.textContent).toBe('Result');
  });

  it.each([
    ['bottom', 'row'],
    ['stacked', 'column'],
  ] as const)('with large size and %s actions, draws an 18 px title first and the actions at the bottom as a %s', (actions, direction) => {
    render(flow(undefined, { actions, size: 'lg' }));

    const drawn = [getComputedStyle(screen.getByText('Held')).fontSize, css('result-reason').fontSize, css('result-actions').flexDirection, css('result-actions').marginTop];

    expect(drawn).toEqual(['18px', '14px', direction, 'auto']);
    expect(screen.getByTestId('result').firstElementChild).toBe(screen.getByTestId('result-head'));
  });
});
