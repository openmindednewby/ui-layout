import { render, screen } from '@testing-library/react';

import { FoldCard } from '../FoldCard/FoldCard';
import { Accordion } from './Accordion';
import { AccordionItem } from './AccordionItem';
import type { AccordionItemLook } from './AccordionItemLook';
import { FoldArrow } from './FoldArrow';

jest.mock('@dloizides/ui-icons', () => ({
  SvgIcon: ({ name, color, testID }: { name: string; color: string; testID?: string }) => <span data-colour={color} data-icon={name} data-testid={testID} />,
}));

const COLOUR = 'rgb(1, 2, 3)';
const PAINTED = 'rgba(1,2,3,1.00)';

function renderItem(look?: AccordionItemLook, openIds: string[] = []): void {
  render(<Accordion openIds={openIds}><AccordionItem id="a" look={look} testID="item" title="Live">body</AccordionItem></Accordion>);
}

const cornerOf = (testID: string): string[] => {
  const { width, height, borderRightWidth, borderBottomWidth, borderTopWidth, borderRightColor } = getComputedStyle(screen.getByTestId(testID));
  return [width, height, borderRightWidth, borderBottomWidth, borderTopWidth, borderRightColor];
};
const turnOf = (testID: string): string => screen.getByTestId(testID).parentElement?.style.transform ?? '';

describe('AccordionItem look', () => {
  it('with the turn arrow, draws an 8 px corner with a 2 px line in the given colour', () => {
    renderItem({ arrow: { kind: FoldArrow.Turn, color: COLOUR } });

    const corner = cornerOf('item-chevron');

    expect(corner).toEqual(['8px', '8px', '2px', '2px', '0px', PAINTED]);
  });

  it.each([[[], 'rotate(-45deg)'], [['a'], 'rotate(45deg)']])('with the turn arrow and open ids %j, points it by %s', (openIds, expected) => {
    renderItem({ arrow: { kind: FoldArrow.Turn } }, openIds);

    const turn = turnOf('item-chevron');

    expect(turn).toBe(expected);
  });

  it('with only an arrow colour, keeps the chevron icon and paints it', () => {
    renderItem({ arrow: { color: COLOUR } });

    const { icon, colour } = screen.getByTestId('item-chevron').dataset;

    expect([icon, colour]).toEqual(['chevronDown', COLOUR]);
  });

  it('with a horizontal body inset of 0, gives the body the full width and keeps the 12 px below it', () => {
    renderItem({ bodyInset: { x: 0 } });

    const { paddingLeft, paddingRight, paddingBottom } = getComputedStyle(screen.getByTestId('item-body'));

    expect([paddingLeft, paddingRight, paddingBottom]).toEqual(['0px', '0px', '12px']);
  });

  it('without a look, keeps the chevron icon and the 16 px body inset', () => {
    renderItem();

    const shown = [screen.getByTestId('item-chevron').dataset.icon, getComputedStyle(screen.getByTestId('item-body')).paddingLeft, turnOf('item-chevron')];

    expect(shown).toEqual(['chevronDown', '16px', 'rotate(0deg)']);
  });
});

describe('FoldCard arrow', () => {
  it('with a turn arrow, hands it to the header', () => {
    render(<FoldCard arrow={{ kind: FoldArrow.Turn, color: COLOUR }} hint="Folds" testID="c" title="Card">body</FoldCard>);

    const corner = cornerOf('c-fold-chevron');

    expect(corner[5]).toBe(PAINTED);
  });
});
