const HEX_BASE = 16;
const CHANNEL_MAX = 255;
const SHORT_LENGTH = 4;
const CHANNEL_STARTS = [1, 3, 5];
const CHANNEL_WIDTH = 2;

function longHex(hex: string): string {
  return hex.length === SHORT_LENGTH ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
}

function channels(hex: string): number[] {
  const full = longHex(hex);
  return CHANNEL_STARTS.map((start) => parseInt(full.slice(start, start + CHANNEL_WIDTH), HEX_BASE));
}

/** The colour `share` (0..1) of the way from `base` to `color`, as #rrggbb. */
export function mixHex(color: string, base: string, share: number): string {
  const from = channels(base);
  const to = channels(color);
  const mixed = from.map((value, i) => Math.min(CHANNEL_MAX, Math.round(value + ((to[i] ?? value) - value) * share)));
  return `#${mixed.map((value) => value.toString(HEX_BASE).padStart(CHANNEL_WIDTH, '0')).join('')}`;
}
