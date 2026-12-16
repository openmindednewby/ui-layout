import { render, screen } from '@testing-library/react';

import { FlowColumns } from './FlowColumns';
import { FlowNodeLook } from './FlowNodeLook';

const COLORS = { surface: 'white', border: 'rgb(1, 1, 1)', strong: 'rgb(2, 2, 2)', text: 'black', muted: 'gray', line: 'rgb(3, 3, 3)' };
const COLUMNS = [
  { key: 'in', weight: 1.3, nodes: [{ key: 'a', title: 'First', detail: 'one run', edge: 'rgb(9, 9, 9)' }, { key: 'b', title: 'Second' }] },
  { key: 'rule', nodes: [{ key: 'r', caption: 'Rule', title: 'Any open', look: FlowNodeLook.Box }] },
  { key: 'out', nodes: [{ key: 'o', caption: 'Result', title: 'Open', look: FlowNodeLook.Strong }, { key: 'n', caption: 'Next', title: 'Decide', look: FlowNodeLook.Dashed }] },
];

function draw(wide: boolean): HTMLElement {
  render(<FlowColumns colors={COLORS} columns={COLUMNS} testID="flow" wide={wide} />);
  return screen.getByTestId('flow');
}

describe('FlowColumns', () => {
  it('when wide, puts the columns in a row with one arrow between each pair', () => {
    const flow = draw(true);

    const arrows = screen.getAllByTestId('flow-arrow');

    expect([getComputedStyle(flow).flexDirection, arrows.length, arrows.every((arrow) => arrow.getAttribute('aria-hidden') === 'true')]).toEqual(['row', 2, true]);
  });

  it('when narrow, stacks the columns in the same order', () => {
    const flow = draw(false);

    const text = flow.textContent ?? '';

    expect([getComputedStyle(flow).flexDirection, ['First', 'Any open', 'Open', 'Decide'].map((word) => text.indexOf(word)).every((at, i, all) => i === 0 || at > all[i - 1])]).toEqual(['column', true]);
  });

  it('with an edge colour, draws that node a thick left edge in it', () => {
    draw(true);

    const node = getComputedStyle(screen.getByTestId('flow-node-a'));

    expect([node.borderLeftWidth, node.borderLeftColor]).toEqual(['4px', 'rgba(9,9,9,1.00)']);
  });

  it('with a dashed node, draws a dashed border', () => {
    draw(true);

    const node = getComputedStyle(screen.getByTestId('flow-node-n'));

    expect(node.borderTopStyle).toBe('dashed');
  });
});
