import { render, screen } from '@testing-library/react';

import { CapsuleShowcase } from './Capsule.showcase';

jest.mock('react-native-svg', () => ({ __esModule: true, default: () => <svg />, Path: () => <path />, Circle: () => <circle /> }));

describe('CapsuleShowcase', () => {
  it('with every tone, shows a sample label, never a translation key', () => {
    const showcase = <CapsuleShowcase />;

    render(showcase);

    expect(screen.getAllByTestId(/^showcase-capsule-.*-label$/).map((label) => label.textContent).filter((text) => text?.startsWith('showcase.'))).toEqual([]);
  });
});
