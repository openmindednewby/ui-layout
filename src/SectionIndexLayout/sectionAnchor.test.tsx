import { fireEvent, render, screen } from '@testing-library/react';

import { findSectionAnchor } from './sectionAnchor';
import { SectionIndexLayout } from './SectionIndexLayout';

const SECTIONS = [
  { key: 'health', title: 'List health', content: 'health body' },
  { key: 'audit', title: 'Audit', content: 'audit body' },
];
const WIDE = 0;
const HIDDEN = { display: 'none' };

describe('scrollToSection', () => {
  it('with a hidden earlier layout using the same keys, scrolls the visible copy of the section', () => {
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function record(this: Element): void {
      scrolled.push(this);
    };
    render(
      <>
        <div style={HIDDEN}>
          <SectionIndexLayout breakpoint={WIDE} indexHeading="On this page" itemHint="Scrolls to the section" sections={SECTIONS} />
        </div>
        <SectionIndexLayout breakpoint={WIDE} indexHeading="On this page" itemHint="Scrolls to the section" sections={SECTIONS} />
      </>,
    );
    const visibleAnchor = screen.getAllByTestId('section-index-section-audit')[1];

    fireEvent.click(screen.getAllByTestId('section-index-index-audit')[1]);

    expect(scrolled).toHaveLength(1);
    expect(scrolled[0]).toBe(visibleAnchor);
  });
});

describe('findSectionAnchor', () => {
  it('with every copy hidden, returns null', () => {
    render(
      <div style={HIDDEN}>
        <SectionIndexLayout breakpoint={WIDE} indexHeading="On this page" itemHint="Scrolls to the section" sections={SECTIONS} />
      </div>,
    );

    const anchor = findSectionAnchor('section-index-section-audit');

    expect(anchor).toBeNull();
  });
});
