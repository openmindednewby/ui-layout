export type TapToggleStyle = 'icon' | 'short' | 'row' | 'label';

export const ICON_TOGGLE_BELOW_PX = 400;

export const enum ToggleLook {
  Icon = 'icon',
  Text = 'text',
  Row = 'row',
}

/** The look a toggle style resolves to at the given window width. */
export function resolveToggleLook(style: TapToggleStyle, windowWidth: number): ToggleLook {
  if (style === 'row') return ToggleLook.Row;
  if (style === 'icon' && windowWidth < ICON_TOGGLE_BELOW_PX) return ToggleLook.Icon;
  return ToggleLook.Text;
}
