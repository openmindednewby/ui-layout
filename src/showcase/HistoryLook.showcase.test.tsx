import { render, screen } from '@testing-library/react';

import { DecisionBars } from '../DecisionBars/DecisionBars';
import { MiniFlowChart } from '../MiniFlowChart/MiniFlowChart';
import { SectionChips } from '../SectionIndexLayout/SectionChips';
import { StickyRowViewer } from '../StickyRowViewer/StickyRowViewer';
import { TabsVariant } from '../Tabs/TabsVariant';
import { UnderlineTabs } from '../Tabs/UnderlineTabs';
import { TimeRailRow } from '../TimeRailRow/TimeRailRow';
import { HistoryLookShowcase } from './HistoryLook.showcase';

const FILL = 'rgb(1, 2, 3)';
const FILL_CSS = 'rgba(1,2,3,1.00)';
const RING = 'rgb(4, 5, 6)';
const RING_CSS = 'rgba(4,5,6,1.00)';
const STEP = { key: 'a', label: 'First', color: 'rgb(10, 10, 10)', changed: false, fill: FILL };
const RESULT = { key: 'r', label: 'Outcome', color: 'rgb(30, 30, 30)', changed: false };
const parentOf = (text: string): HTMLElement => screen.getByText(text).parentElement as HTMLElement;

describe('SectionChips look', () => {
  it('with a look, fills a chip at rest, pads it by 10 px and rings only the active chip', () => {
    render(<SectionChips dense pill small activeKey="a" groupLabel="g" itemHint="h" look={{ restFill: FILL, activeRing: RING }} sections={[{ key: 'a', title: 'A', content: null }, { key: 'b', title: 'B', content: null }]} testID="c" onSelect={jest.fn()} />);

    const rest = getComputedStyle(screen.getByTestId('c-pill-b'));
    const active = getComputedStyle(screen.getByTestId('c-pill-a'));

    expect({ ground: rest.backgroundColor, edge: rest.borderTopColor, inset: parseInt(rest.paddingLeft, 10) + parseInt(rest.borderLeftWidth, 10), ring: active.borderTopColor }).toEqual({ ground: FILL, edge: FILL_CSS, inset: 10, ring: RING_CSS });
  });
});

describe('MiniFlowChart tinted', () => {
  it('when tinted, fills the bar, widens its edge to 3 px and drops the dash before the result', () => {
    render(<MiniFlowChart framed tinted accessibilityLabel="Chart" result={RESULT} steps={[STEP]} testID="t" />);

    const bar = getComputedStyle(parentOf('First'));

    expect({ ground: bar.backgroundColor, edge: bar.borderLeftWidth, parts: screen.getByTestId('t').children.length }).toEqual({ ground: FILL, edge: '3px', parts: 2 });
  });
});

describe('MiniFlowChart tinted result', () => {
  it('with a fill on the result, draws its box on the fill with the border and text in its own colour', () => {
    render(<MiniFlowChart framed tinted accessibilityLabel="Chart" outline={RING} result={{ ...RESULT, color: 'rgb(30, 30, 30)', fill: FILL }} steps={[STEP]} />);

    const box = getComputedStyle(parentOf('Outcome'));

    expect({ ground: box.backgroundColor, edge: box.borderTopColor, ink: getComputedStyle(screen.getByText('Outcome')).color }).toEqual({ ground: FILL, edge: 'rgba(30,30,30,1.00)', ink: 'rgb(30, 30, 30)' });
  });

  it('with a changed result on a fill, marks the change with an outline around its own border', () => {
    render(<MiniFlowChart framed tinted accessibilityLabel="Chart" outline={RING} result={{ ...RESULT, fill: FILL, changed: true }} steps={[STEP]} />);

    const box = getComputedStyle(parentOf('Outcome'));

    expect({ edge: box.borderTopColor, outline: box.outlineWidth }).toEqual({ edge: 'rgba(30,30,30,1.00)', outline: '1px' });
  });

  it('without a fill on the result, keeps the outline colour for its border and text', () => {
    render(<MiniFlowChart framed tinted accessibilityLabel="Chart" outline={RING} result={RESULT} steps={[STEP]} />);

    const edge = getComputedStyle(parentOf('Outcome')).borderTopColor;

    expect(edge).toBe(RING_CSS);
  });
});

describe('DecisionBars tint', () => {
  it('with a fill and an ink, draws the bar on the fill with its text in the ink', () => {
    render(<DecisionBars accessibilityHint="h" accessibilityLabel="l" bars={[{ key: 'id', label: 'ID', word: 'passed', color: 'green', fill: FILL, ink: RING }]} resultCaption="r" resultValue="v" testID="d" />);

    const colors = [getComputedStyle(screen.getByTestId('d-id')).backgroundColor, getComputedStyle(parentOf('ID')).color];

    expect(colors).toEqual([FILL, RING]);
  });

  it('when stacked, gives the result box the full width', () => {
    render(<DecisionBars stacked accessibilityHint="h" accessibilityLabel="l" bars={[]} resultCaption="r" resultValue="v" testID="s" />);

    const width = getComputedStyle(screen.getByTestId('s-result')).width;

    expect(width).toBe('100%');
  });
});

describe('row spacing', () => {
  it('with a time width, sizes the time column', () => {
    render(<TimeRailRow rail={null} testID="row" time="09:20" timeWidth={40}>{null}</TimeRailRow>);

    const width = getComputedStyle(screen.getByTestId('row-time')).width;

    expect(width).toBe('40px');
  });

  it('with a gap, sets the space between list and viewer', () => {
    render(<StickyRowViewer gap={14} list={null} rowTop={0} testID="split" viewer={null} width={330} />);

    const gap = getComputedStyle(screen.getByTestId('split')).gap;

    expect(gap).toBe('14px');
  });
});

describe('UnderlineTabs light variant', () => {
  it('with the light variant, draws a regular 13 px label over a 2 px underline in a scrolling strip', () => {
    render(<UnderlineTabs accessibilityLabel="t" activeKey="a" tabs={[{ key: 'a', label: 'Alpha', testID: 'tab-a' }]} variant={TabsVariant.UnderlineLight} onChange={jest.fn()} />);

    const label = getComputedStyle(screen.getByText('Alpha'));

    expect({ size: label.fontSize, weight: label.fontWeight, line: getComputedStyle(screen.getByTestId('tab-a')).borderBottomWidth, scroll: getComputedStyle(screen.getByRole('tablist')).overflowX }).toEqual({ size: '13px', weight: '400', line: '2px', scroll: 'auto' });
  });
});

describe('HistoryLookShowcase', () => {
  it('with a theme, shows the default and the opt-in look of each part', () => {
    render(<HistoryLookShowcase theme={{ colors: {}, palette: { primary: {} } } as never} />);

    const charts = [screen.queryByTestId('history-look-default'), screen.queryByTestId('history-look-tinted')];

    expect(charts).not.toContain(null);
  });
});
