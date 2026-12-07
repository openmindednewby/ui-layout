import React from 'react';

import { render, screen } from '@testing-library/react';

import { CopyStatus } from '../CopyableId/CopyStatus';
import { CopyLinkButton } from './CopyLinkButton';
import { copyStatusLabel } from './copyStatusLabel';

const LABELS = { copy: 'copy', copied: 'copied', failed: 'failed' };
const button = (label: string): React.ReactElement => <span data-testid="copy-link">{label}</span>;

describe('copyStatusLabel', () => {
  it('with each status, returns its label', () => {
    const labels = [CopyStatus.Idle, CopyStatus.Copied, CopyStatus.Failed].map((status) => copyStatusLabel(status, LABELS));

    expect(labels).toEqual(['copy', 'copied', 'failed']);
  });
});

describe('CopyLinkButton', () => {
  it('with an empty link, renders nothing', () => {
    render(<CopyLinkButton labels={LABELS} link="" renderButton={button} />);

    expect(screen.queryByTestId('copy-link')).toBeNull();
  });

  it('with a link and no copy yet, hands the copy label to the button slot', () => {
    render(<CopyLinkButton labels={LABELS} link="https://example.test/a?b=1" renderButton={button} />);

    expect(screen.getByTestId('copy-link').textContent).toBe('copy');
  });
});
