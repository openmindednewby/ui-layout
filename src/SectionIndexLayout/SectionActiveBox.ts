export interface SectionActiveBox {
  chip: string;
  fill: string;
  ink: string;
  hover?: string;
}

export type SectionActiveColor = string | SectionActiveBox;

/** The box look of the current entry, or undefined when the colour only draws the side bar. */
export function activeBoxOf(active: SectionActiveColor | undefined): SectionActiveBox | undefined {
  return typeof active === 'object' ? active : undefined;
}

/** The plain colour of the current chip and of the side bar. */
export function activeInkOf(active: SectionActiveColor | undefined): string | undefined {
  return typeof active === 'object' ? active.chip : active;
}
