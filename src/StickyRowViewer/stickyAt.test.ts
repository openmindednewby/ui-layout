import { stickyAt } from './StickyRowViewer';

describe('stickyAt', () => {
  it('with a top offset, pins the viewer that far below the scroll top', () => {
    const top = 76;

    const style = stickyAt(top);

    expect(style).toEqual({ position: 'sticky', top: 76 });
  });
});
