import { fireEvent, render, screen } from '@testing-library/react';

import { Accordion } from './Accordion';
import { AccordionItem } from './AccordionItem';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

describe('AccordionItem action', () => {
  it('when the action is pressed, leaves the item closed', () => {
    const onAction = jest.fn();
    render(<Accordion><AccordionItem action={<button data-testid="anchor" type="button" onClick={onAction} />} id="a" title="First"><span>Body</span></AccordionItem></Accordion>);

    fireEvent.click(screen.getByTestId('anchor'));

    expect({ pressed: onAction.mock.calls.length, expanded: screen.getByTestId('accordion-item-a').getAttribute('aria-expanded') }).toEqual({ pressed: 1, expanded: 'false' });
  });
});
