import { ICON_TOGGLE_BELOW_PX, resolveToggleLook, ToggleLook } from './TapToggleStyle';

const PHONE_WIDTH = 360;
const DESKTOP_WIDTH = 1280;

describe('resolveToggleLook', () => {
  it('icon style below the breakpoint, renders the chevron', () => {
    expect(resolveToggleLook('icon', PHONE_WIDTH)).toBe(ToggleLook.Icon);
  });

  it('icon style at the breakpoint, renders the full label', () => {
    expect(resolveToggleLook('icon', ICON_TOGGLE_BELOW_PX)).toBe(ToggleLook.Text);
  });

  it('icon style on desktop, renders the full label', () => {
    expect(resolveToggleLook('icon', DESKTOP_WIDTH)).toBe(ToggleLook.Text);
  });

  it('short and label styles on a phone, render text', () => {
    expect([resolveToggleLook('short', PHONE_WIDTH), resolveToggleLook('label', PHONE_WIDTH)]).toEqual([ToggleLook.Text, ToggleLook.Text]);
  });

  it('row style at any width, renders the label row', () => {
    expect([resolveToggleLook('row', PHONE_WIDTH), resolveToggleLook('row', DESKTOP_WIDTH)]).toEqual([ToggleLook.Row, ToggleLook.Row]);
  });
});
