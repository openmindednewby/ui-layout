import { render, screen } from '@testing-library/react';

import { UiProvider } from '@dloizides/ui-feedback';

import { LIGHT_THEME } from '../__testing__/badgeThemes';
import { ControlRowHugShowcase } from './ControlRowHug.showcase';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));
jest.mock('react-native-svg', () => ({ __esModule: true, default: ({ children }: { children?: unknown }) => <svg>{children as never}</svg>, Circle: () => null, Path: ({ d }: { d: string }) => <path d={d} /> }));

describe('ControlRowHugShowcase', () => {
  it('with stacked actions, spaces the actions by the 12 px control gap and pads the row 4 px', () => {
    render(<UiProvider t={(key) => key} theme={LIGHT_THEME}><ControlRowHugShowcase theme={LIGHT_THEME} /></UiProvider>);

    const spacing = { gap: getComputedStyle(screen.getByTestId('showcase-row-hug-actions-actions')).gap, pad: getComputedStyle(screen.getByTestId('showcase-row-hug-actions')).paddingTop };

    expect(spacing).toEqual({ gap: '12px', pad: '4px' });
  });
});
