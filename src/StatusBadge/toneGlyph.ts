import { BadgeTone } from './BadgeTone';

/** The glyph shown before a label so a tone never relies on colour alone. */
export const TONE_GLYPH: Record<BadgeTone, string> = {
  [BadgeTone.Neutral]: '–',
  [BadgeTone.Info]: 'i',
  [BadgeTone.Success]: '✓',
  [BadgeTone.Warning]: '!',
  [BadgeTone.Danger]: '✕',
};
