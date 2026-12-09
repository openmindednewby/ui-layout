import type { UiTheme } from '@dloizides/ui-feedback';

import { driftBadgePaint } from './driftBadgePaint';

const base = { colors: { text: 'text', surfaceElevated: 'raised' }, palette: { primary: {} } };

describe('driftBadgePaint', () => {
  it('with light and deep warning steps, pairs the light fill with the deep ink', () => {
    const theme = { ...base, semantic: { error: {}, warning: { 100: 'warn100', 900: 'warn900' } } } as unknown as UiTheme;

    const paint = driftBadgePaint(theme);

    expect(paint).toEqual({ color: 'warn900', backgroundColor: 'warn100' });
  });

  it('without the warning steps, falls back to the neutral tone colours', () => {
    const theme = { ...base, semantic: { error: {}, warning: {} } } as unknown as UiTheme;

    const paint = driftBadgePaint(theme);

    expect(paint).toEqual({ color: 'text', backgroundColor: 'raised' });
  });
});
