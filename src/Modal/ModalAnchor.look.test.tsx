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

describe('Modal top anchor and border look', () => {
  it('with a top offset, anchors the dialog that far from the top instead of centring', () => {
    render(<Modal look={{ top: 207 }} testID="dlg" visible onClose={noop} />);

    const overlay = getComputedStyle(screen.getByTestId('dlg').parentElement as HTMLElement);

    expect({ justify: overlay.justifyContent, top: overlay.paddingTop }).toEqual({ justify: 'flex-start', top: '207px' });
  });

  it('with no look, keeps the dialog centred and borderless', () => {
    render(<Modal testID="dlg" visible onClose={noop} />);

    const style = { justify: getComputedStyle(screen.getByTestId('dlg').parentElement as HTMLElement).justifyContent, border: getComputedStyle(screen.getByTestId('dlg')).borderTopWidth };

    expect(style).toEqual({ justify: 'center', border: '0px' });
  });

  it('with a border width, draws the dialog border at that width', () => {
    render(<Modal look={{ borderWidth: 1 }} testID="dlg" visible onClose={noop} />);

    const border = getComputedStyle(screen.getByTestId('dlg')).borderTopWidth;

    expect(border).toBe('1px');
  });
});

describe('ConfirmDialog button and anchor look', () => {
  it('with button padding and min width, passes them to both buttons and the anchor to the dialog', () => {
    render(<ConfirmDialog look={{ top: 120, borderWidth: 1, buttonPaddingX: 20, buttonMinWidth: 0 }} testID="cd" title="t" visible onCancel={noop} onConfirm={noop} />);

    const seen = { confirm: screen.getByTestId('cd-confirm').getAttribute('data-look'), cancel: screen.getByTestId('cd-cancel').getAttribute('data-look'), top: getComputedStyle(screen.getByTestId('cd').parentElement as HTMLElement).paddingTop };

    expect(seen).toEqual({ confirm: '{"paddingX":20,"minWidth":0}', cancel: '{"paddingX":20,"minWidth":0}', top: '120px' });
  });

  it('with no look, passes no button look', () => {
    render(<ConfirmDialog testID="cd" title="t" visible onCancel={noop} onConfirm={noop} />);

    const look = screen.getByTestId('cd-confirm').getAttribute('data-look');

    expect(look).toBe('null');
  });
});

describe('KeyValueRows line height', () => {
  it('with a line height, sets it on label and value', () => {
    render(<KeyValueRows lineHeight={18.85} rows={[{ key: 'a', label: 'A', value: '1' }]} testID="kv" />);

    const value = getComputedStyle(screen.getByTestId('kv-a-value')).lineHeight;

    expect(value).toBe('18.85px');
  });
});
