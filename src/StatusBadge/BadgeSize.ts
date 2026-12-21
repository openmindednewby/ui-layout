/**
 * StatusBadge box: `Regular` is the default 10x4 px pill with a 12 px radius; `Compact` is the
 * table-cell chip (8x1 px padding, fully round, 17 px line), sized to sit inside a 34 px compact row;
 * `Tag` (8x3 px) and `TagSlim` (8x2 px) are the squarer count and state tags: 6 px radius, 17 px line.
 */
export const enum BadgeSize {
  Regular = 'regular',
  Compact = 'compact',
  Tag = 'tag',
  TagSlim = 'tagSlim',
}
