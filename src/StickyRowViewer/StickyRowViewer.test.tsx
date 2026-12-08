import { render, screen } from '@testing-library/react';

import { describedByNode } from '../__testing__/a11yVisibility';
import { StickyRowViewer } from './StickyRowViewer';

describe('StickyRowViewer', () => {
  it('with a viewer, opens it level with the picked row at the given width and sticks it to the top', () => {
    render(<StickyRowViewer list={<span>rows</span>} rowTop={120} testID="split" viewer={<span data-testid="viewer">detail</span>} width={360} />);

    const style = getComputedStyle(screen.getByTestId('viewer').parentElement as HTMLElement);

    expect({ top: style.marginTop, width: style.width, position: style.position }).toEqual({ top: '120px', width: '360px', position: 'sticky' });
  });

  it('without a viewer, renders only the list', () => {
    render(<StickyRowViewer list={<span>rows</span>} rowTop={0} testID="split" viewer={null} width={360} />);

    const children = screen.getByTestId('split').children.length;

    expect(children).toBe(1);
  });

  it('with a label and hint, names the region and describes it', () => {
    render(<StickyRowViewer accessibilityHint="Pick a row to open it" accessibilityLabel="History" list={<span>rows</span>} rowTop={0} testID="named" viewer={null} width={360} />);

    const host = screen.getByTestId('named');

    expect({ label: host.getAttribute('aria-label'), hint: describedByNode(host)?.textContent }).toEqual({ label: 'History', hint: 'Pick a row to open it' });
  });
});
