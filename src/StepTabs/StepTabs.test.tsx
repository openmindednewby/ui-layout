import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

import { StepTabs } from './StepTabs';
import type { StepTab } from './StepTabs';
import { useStuckOnScroll } from './useStuckOnScroll';
import { STUCK_TRANSITION_MS } from './stuckTransition';
import { StepTabsMarker } from './StepTabsMarker';
import { StepTabsSurface } from './StepTabsSurface';
import type { StepTabsLook } from './StepTabsLook';

const COLORS = { fill: '#eeeeee', ring: '#cccccc', badgeFill: '#333333', badgeRing: '#ffffff' };
const TABS: StepTab[] = [
  { key: 'one', label: 'One', icon: null, badge: <span />, colors: COLORS, accessibilityLabel: 'One: passed', accessibilityHint: 'Opens one', testID: 'step-one' },
  { key: 'two', label: 'Two', caption: 'Every change', icon: null, colors: COLORS, accessibilityLabel: 'Two', accessibilityHint: 'Opens two', testID: 'step-two' },
];

const layoutAt = (y: number): LayoutChangeEvent => ({ nativeEvent: { layout: { x: 0, y, width: 0, height: 0 } } }) as LayoutChangeEvent;
const scrollTo = (y: number): NativeSyntheticEvent<NativeScrollEvent> => ({ nativeEvent: { contentOffset: { x: 0, y } } }) as NativeSyntheticEvent<NativeScrollEvent>;

const renderTabs = (compact: boolean, onChange: (key: string) => void = jest.fn()): void => {
  render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="#0000ff" compact={compact} labelColor="#111111" tabs={TABS} testID="steps" onChange={onChange} />);
};

describe('StepTabs', () => {
  it('with a caption on one step, shows it under that label only', () => {
    renderTabs(false);

    const captions = [screen.queryByTestId('step-one-caption'), screen.queryByTestId('step-two-caption')?.textContent];

    expect(captions).toEqual([null, 'Every change']);
  });

  it('when compact, drops the caption with the label', () => {
    renderTabs(true);

    const caption = screen.queryByTestId('step-two-caption');

    expect(caption).toBeNull();
  });

  it('with a step pressed, reports its key', () => {
    const onChange = jest.fn();
    renderTabs(false, onChange);

    fireEvent.click(screen.getByTestId('step-two'));

    expect(onChange).toHaveBeenCalledWith('two');
  });

  it('when compact, drops the labels and keeps the badge', () => {
    renderTabs(true);

    const label = screen.queryByTestId('step-one-label');

    expect([label, screen.queryByTestId('step-one-badge') !== null]).toEqual([null, true]);
  });

  it('with one active key, marks only that tab aria-selected', () => {
    render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="#0000ff" compact={false} labelColor="#111111" tabs={TABS} testID="steps" onChange={jest.fn()} />);

    const selected = screen.getAllByRole('tab').map((tab) => tab.getAttribute('aria-selected'));

    expect(selected).toEqual(TABS.map((tab) => String(tab.key === 'one')));
  });

  it('when not compact, shows each label', () => {
    renderTabs(false);

    const label = screen.getByTestId('step-two-label');

    expect(label.textContent).toBe('Two');
  });
});

describe('useStuckOnScroll', () => {
  beforeEach(() => { jest.useFakeTimers(); });
  afterEach(() => { jest.useRealTimers(); });

  it('scrolled past the header place, is stuck', () => {
    const { result } = renderHook(() => useStuckOnScroll());
    act(() => result.current.onLayout(layoutAt(200)));

    act(() => result.current.onScroll(scrollTo(201)));

    expect(result.current.stuck).toBe(true);
  });

  it('once stuck and scrolled back less than the release, stays stuck', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => result.current.onLayout(layoutAt(200)));
    act(() => result.current.onScroll(scrollTo(260)));
    act(() => { jest.advanceTimersByTime(STUCK_TRANSITION_MS); });

    act(() => result.current.onScroll(scrollTo(190)));

    expect(result.current.stuck).toBe(true);
  });

  it('once stuck and scrolled back past the release, lets go', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => result.current.onLayout(layoutAt(200)));
    act(() => result.current.onScroll(scrollTo(260)));
    act(() => { jest.advanceTimersByTime(STUCK_TRANSITION_MS); });

    act(() => result.current.onScroll(scrollTo(170)));

    expect(result.current.stuck).toBe(false);
  });

  it('with the header at the content top and scrolled back to the top, lets go', () => {
    const { result } = renderHook(() => useStuckOnScroll(24));
    act(() => result.current.onLayout(layoutAt(0)));
    act(() => result.current.onScroll(scrollTo(400)));
    act(() => { jest.advanceTimersByTime(STUCK_TRANSITION_MS); });

    act(() => result.current.onScroll(scrollTo(0)));

    expect(result.current.stuck).toBe(false);
  });

  it('before any layout, is never stuck', () => {
    const { result } = renderHook(() => useStuckOnScroll());

    act(() => result.current.onScroll(scrollTo(5000)));

    expect(result.current.stuck).toBe(false);
  });
});

const lookOf = (surface: StepTabsSurface): StepTabsLook => ({ surface, marker: StepTabsMarker.Ring, colors: { background: '#ffffff', border: '#dddddd', shadow: '#000000' }, header: <span data-testid="strip-head" /> });
const renderLook = (surface: StepTabsSurface, compact: boolean): void => {
  render(<StepTabs accessibilityHint="steps.hint" accessibilityLabel="Steps" activeKey="one" activeRingColor="#0000ff" compact={compact} labelColor="#111111" look={lookOf(surface)} tabs={TABS} testID="steps" onChange={jest.fn()} />);
};

describe('StepTabs look', () => {
  it('with the card-header surround at rest, wraps the strip and shows the header', () => {
    renderLook(StepTabsSurface.CardHeader, false);

    const shown = [screen.queryByTestId('steps-surround') !== null, screen.queryByTestId('strip-head') !== null];

    expect(shown).toEqual([true, true]);
  });

  it('with the card-header surround stuck, drops the header and keeps the surround', () => {
    renderLook(StepTabsSurface.CardHeader, true);

    const shown = [screen.queryByTestId('steps-surround') !== null, screen.queryByTestId('strip-head') !== null];

    expect(shown).toEqual([true, false]);
  });

  it('with the plain surround, renders no surround', () => {
    renderLook(StepTabsSurface.Plain, false);

    const surround = screen.queryByTestId('steps-surround');

    expect(surround).toBeNull();
  });

  it('when compact, marks only the selected chip with a bar', () => {
    renderLook(StepTabsSurface.Band, true);

    const bars = [screen.queryByTestId('step-one-bar') !== null, screen.queryByTestId('step-two-bar') !== null];

    expect(bars).toEqual([true, false]);
  });

  it('when not compact, never shrinks a step below its label so a long label stays inside its step', () => {
    renderTabs(false);

    const style = window.getComputedStyle(screen.getByTestId('step-one'));

    expect([style.flexBasis, style.flexGrow, style.flexShrink]).toEqual(['auto', '1', '0']);
  });

  it('when not compact, lets a label run wider than its 44 px step instead of clipping it', () => {
    renderTabs(false);

    const style = window.getComputedStyle(screen.getByTestId('step-one-label'));

    expect([style.maxWidth, style.overflow, style.textOverflow, style.flexShrink]).toEqual(['', '', '', '0']);
  });
});

describe('useStuckOnScroll unmeasured top', () => {
  it('with an unmeasured top of 0 and no layout, sticks once scrolled', () => {
    const { result } = renderHook(() => useStuckOnScroll(24, 0));

    act(() => result.current.onScroll(scrollTo(10)));

    expect(result.current.stuck).toBe(true);
  });
});
