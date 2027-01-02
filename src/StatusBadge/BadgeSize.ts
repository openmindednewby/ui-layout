/**
 * StatusBadge size. Every size draws the one chip box from `CHIP_SIZE` (23 px high, 12 px text on a 17 px line,
 * 10 px side padding). `Regular` and `Compact` are fully round; `Tag` and `TagSlim` keep a 6 px corner.
 */
export const enum BadgeSize {
  Regular = 'regular',
  Compact = 'compact',
  Tag = 'tag',
  TagSlim = 'tagSlim',
}
