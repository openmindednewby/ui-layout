import { render, screen } from '@testing-library/react';

import { KeyValueRows } from '../LabelValueLine/KeyValueRows';
import { ConfirmDialog } from './ConfirmDialog';
import { Modal } from './Modal';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

jest.mock('@dloizides/ui-buttons', () => {
  const ReactModule = require('react') as typeof import('react');
  interface StubButtonProps { label: string; testID: string; look?: unknown; onPress: () => void }
  const Button = ({ label, testID, look, onPress }: StubButtonProps) =>
    ReactModule.createElement('button', { 'data-testid': testID, 'data-look': JSON.stringify(look ?? null), onClick: onPress }, label);
  return { Button, IconButton: () => null };
});

const noop = (): void => undefined;

describe('Modal header gap look', () => {
  it('with a header gap, puts that space between the header and the body', () => {
    render(<Modal look={{ headerGap: 8 }} testID="dlg" title="t" visible onClose={noop} />);

    const gap = getComputedStyle(screen.getByTestId('dlg-header')).marginBottom;

    expect(gap).toBe('8px');
  });

  it('with no look, keeps the 12 px header gap', () => {
    render(<Modal testID="dlg" title="t" visible onClose={noop} />);

    const gap = getComputedStyle(screen.getByTestId('dlg-header')).marginBottom;

    expect(gap).toBe('12px');
  });

  it('with a confirm dialog look, passes the header gap and the button border per variant on', () => {
    render(<ConfirmDialog look={{ headerGap: 8, buttonBorderWidthByVariant: { primary: 1 } }} testID="cd" title="t" visible onCancel={noop} onConfirm={noop}><KeyValueRows rows={[]} testID="rows" /></ConfirmDialog>);

    const passed = { gap: getComputedStyle(screen.getByTestId('cd-header')).marginBottom, look: document.querySelector('[data-look]')?.getAttribute('data-look') };

    expect(passed).toEqual({ gap: '8px', look: JSON.stringify({ borderWidthByVariant: { primary: 1 } }) });
  });
});
