# Changelog

## 1.168.0

- `ModalDropdown` inline menu: on web an open menu grows to the room left in the window on its side of the trigger, instead of stopping at 300 px. It opens above only when it does not fit below and there is more room above, now judged on its full height. Short menus, keys and focus do not change.
- While more rows follow, the menu shows a fade and a down arrow at its bottom edge (`<testID>-menu-more`); they go at the end of the list. Story `ModalDropdownLongMenu.showcase.tsx`.

## 1.167.0

- `CountBadge`, `DriftChip`, `IdChip`, `SectionChips` and the chip plate draw the `CHIP_SIZE` chip: 23 px high, 12 px text on a 17 px line, 10 px sides. `CountBadge` was 20 px; `DriftChip` `md` was 28 px / 13 px and `sm` 22 px / 11 px (both sizes now draw the one chip); `IdChip` was a 44 px box (compact 22 px, 4 px corner) and is now a 23 px box with a 6 px corner inside its 44 px hit box; `SectionChips` was a 44 px chip (dense pill 38 px, small 32 px, 13-14 px labels) and is now a 23 px pill (`-pill-<key>`, which now carries the fill) inside a 44 px hit box (`-chip-<key>`).
- Chip height changes to 23 px / 12 px text (CHIP-TOKEN-1): sight each app after its bump.

## 1.166.0

- `StatusBadge`: every size draws the `CHIP_SIZE` chip, 23 px high, 12 px text on a 17 px line, 10x3 px padding; a dashed badge gives the 1 px border back. `Regular` and `Compact` are now the same fully round chip (Regular was a 12 px corner, Compact 19 px high); `Tag` and `TagSlim` keep their 6 px corner at 23 px.
- Chip height changes to 23 px / 12 px text (CHIP-TOKEN-1): sight each app after its bump.
- Needs `@dloizides/design-tokens` ^1.40.0 (`CHIP_SIZE`).

## 1.165.0

- `FlowCheckRow` `side`: once the actions wrap taller than the text column, the title and status pill line up with the first line of actions instead of the middle of the block. Rows whose actions fit on one line do not move. Story `FlowSideWrap.showcase.tsx`.

## 1.159.0

- Theme settings, both opt-in: `theme.radii` rounds the parts by kind of box and `theme.typography.textFont` is the font of all text a part draws. A theme with neither gives the same output as before. Corners apply to `SectionCard`, `RunHistoryRow`, `WidgetCard`, `ActionCard`, `StatTile`, `FactCard`, `Modal` (`card`), `FlowResultCard` (`panel`), `FlowCheckRow` (`row`), `RecordActionButton` (`control`) and `StatusBadge` (`badge`); a part's own look wins.
- `StepTrack`: opt-in `look` (`shape` ring or tile, `filled`, `tones` per state). Each step then shows its `icon` with a small status mark (`markIcon`) and a `detail` line.
- `SectionCard`: `title` is optional; opt-in `heading` (`icon`, `color`, `band`) and `look.padding: 'none'` for rows that run to the edge.
- `FlowChart`: opt-in `look`: `stepGap`, and `row` for its check rows (`statusFirst`, `titleWidth` while wide, `evenBorder`, `detailSize`).
- `FlowResultCard`: `label` is optional; opt-in `look` (`size: 'lg'`, `actions: 'bottom' | 'stacked'`).
- `StackedFact`: opt-in `look="sentence"`. `TimeRailRow`: opt-in `look` (`tight`, `entry`) and `divided`.
- Stories `RoundLook.showcase.tsx`.
- `SectionCard`: opt-in `look.gap`, `look.paddingY` and `heading.weight`. `FlowChart` `look.row.height`: the height of a one-line check row while the chart is wide; rows with `onPress` keep theirs.
- Peer `@dloizides/ui-feedback` is now `>=1.41.0`, which holds the shared text part and corner helper.

## 1.158.0

- `CardLook`: opt-in `surface` fill (`surface`, `elevated`, `background`). Omitted, the card keeps the theme surface.

## 1.157.0

- `FormDialog`: opt-in `submitDisabled`. The submit button shows the disabled look and is aria-disabled, and neither the button nor Enter calls `onSubmit`. Omitted, nothing changes. Story `FormDialogSubmitDisabled.showcase.tsx`.

## 1.156.0

- SectionChips dense pill: the label line is 36 px so it fills the 38 px pill.

## 1.155.0

- `IdChip`: `filled` also takes `{ ground }`, the same plate as `DriftChip` (6 px corner, 8x3 px padding, 12 px body-font text, no edge) on the caller's colour, with a dark label. `filled` true or omitted, copying and the 44 px tap area are unchanged. Story `ChipPlate.showcase.tsx`.

## 1.154.0

- `DriftChip`: opt-in `plate` (`{ ground }`): a filled chip with a 6 px corner, 8x3 px padding, 12 px text and no edge, on the caller's colour. Story `DriftChipSize.showcase.tsx`.
- `AccordionItem`: opt-in `look`: `arrow` (`kind`: `FoldArrow.Turn` is an 8 px corner that points right when folded and down when open; `color`) and `bodyInset` (`x`, `bottom` in px). `FoldCard` takes the same `arrow`. Omitted, both look as before. Story `FoldCard.showcase.tsx`.

## 1.153.0

- `SegmentedControl`: opt-in `segmentPaddingX`, the side padding of every segment in px. Omitted keeps each variant's own padding. Story `SegmentedJoined.showcase.tsx`.
- `StatusBadge`: `BadgeSize.Tag` (8x3 px) and `BadgeSize.TagSlim` (8x2 px), tags with a 6 px radius and a 17 px line. Regular and Compact are unchanged. Story `StatusBadgeSizes.showcase.tsx`.
- `FoldCard`: opt-in `headerInset` (`x`, `y` in px) for the header padding; the header keeps its 44 px minimum height. Story `FoldCard.showcase.tsx`.
- `StatusRow`: one of several divided rows in a card: a title with an amount or badge at the end of its line, then meta, badge and error slots, with optional actions (at the side, or below) and an optional press that makes only the text a button. Takes focus from script. Story `StatusRow.showcase.tsx`.
- `SegmentedControl`: `SegmentedVariant.Joined`, the Raised look with no gap between the segments. Raised, Filled and Boxed are unchanged. Story `SegmentedJoined.showcase.tsx`.

## 1.149.0

- `FoldCard`: a card whose whole header folds its body, controlled or not, with an opt-in solid `bar` header and a slot at the right. Story `FoldCard.showcase.tsx`.
- `StepTrack`: named steps in one wrapping line, a mark and a spoken text per `StepTrackState` (done, current, todo, failed, cancelled), `aria-current` on the current one, a `bar` slot under them; `stepTrackPercent` gives the share done. Story `StepTrack.showcase.tsx`.
- `ExplainedMenu`: an in-page menu with an explanation per entry: arrow keys, Home, End, Escape, focus on the first entry and back to what opened it; an entry that is off stays and says why. Story `ExplainedMenu.showcase.tsx`.
- `SectionIndexLayout` / `SectionIndex`: `activeColor` also takes `{ chip, fill, ink, hover? }`, which draws the current entry as a tinted box without the side bar; `chip` colours the chips on a narrow screen. A plain colour looks as before. Story `SectionIndexBox.showcase.tsx`.
- `StepTabs` look: a long `footer` shrinks, so the `trailing` part is no longer cut off on a narrow screen.
- `StepTabs`: captions keep a gap between them on a narrow screen, where they ran into each other; the row scrolls sideways to the rest. With room to spare nothing moves.
- `AccordionItem`: opt-in `headerStyle`.

## 1.148.0

- `FlowColumns`: a flow read in columns (inputs, rule, result) with arrows between them, side by side when `wide`, else stacked. Nodes by `FlowNodeLook` (step with a coloured edge, box, strong, dashed). Story `FlowColumns.showcase.tsx`.

## 1.147.0

- `MiniFlowChart` `tinted`: a `result` with a `fill` draws its box on that fill with the border and text in its own `color`; a changed one gets an outline. Without a `fill` nothing changes. Story `HistoryLook.showcase.tsx`.

## 1.146.0

- `FormDialog` opt-in `initialFocusTestID` (web): the control focused on open, or the first control inside that element; default and unknown ids still focus the first field.
- `SectionChips` opt-in `look` (`restFill`, `activeRing`), `MiniFlowChart` opt-in `tinted` with a `fill` per step, `DecisionBars` opt-in `fill` / `ink` per bar and `stacked`, `TimeRailRow` opt-in `timeWidth`, `StickyRowViewer` opt-in `gap`, `TabsVariant.UnderlineLight`. Defaults unchanged. Story `HistoryLook.showcase.tsx`.

## Unreleased

- `KeyValueRows`: a value with no break points (an address, a hash) wraps inside its row instead of running past the card. Values that fit are unchanged. Story `KeyValueRowsLongValue.showcase.tsx`.

## 1.142.0

- `ModalLook` opt-ins `top` (anchor the dialog that far from the viewport top instead of centring) and `borderWidth` (theme border colour); `ConfirmDialogLook` passes them through and adds `buttonPaddingX` / `buttonMinWidth` for both buttons (needs `@dloizides/ui-buttons` >= 1.36.0 for the button look); `KeyValueRows` opt-in `lineHeight`. Defaults unchanged. Story `ConfirmDialogAnchorShowcase` (FIN-P1 round 4).

## 1.140.0

- `SummaryDisclosure` opt-in `compact`: the summary and the Open toggle sit on one row (`${testID}-head`), for one-line folds. Default unchanged. Showcase story `SummaryDisclosureCompact.showcase.tsx`.

## 1.132.0

- `AttemptStrip` opt-in `selectedRingColor`: the selected card's ring takes this colour instead of the theme's info ring; the info fill stays. Default unchanged.

## 1.121.0

- `FlowCheckRow` opt-in `inline`: the actions sit at the right of the title line when they fit (wrap under it when not), for one-line check cards. Default unchanged.
- `FlowChart` opt-in `rail={false}`: when not side by side, a plain stack with the result as a full-width card under the steps, no rail. Default unchanged. Showcase story `FlowCardsOneLine.showcase.tsx`.

## 1.117.0

- `RunHistoryRow` opt-in `inset`: the card holds an inner row (`${testID}-row`) padded 8 px above and below (`cardInsetRowStyle` in the card look), so the history card is 16 px taller like a row inside a card. Default unchanged. Showcase story `RunHistoryInset.showcase.tsx`.

## 1.106.0

- `FlowStep` opt-in `meta` (a muted line at the end of the head, kept on slim rows) and `tinted` (fills with `colors.tint`); a waiting step now draws its border in the edge colour.
- New `FlowChart`: steps joined by lines to one result; wide = steps beside a full-height result of `resultWidth`, narrow = a rail into the result below; `pathFirst` draws the first step's way in the `path` colour. Colours come in through props.

## 1.105.0

- New `BandList`: a key of bands (swatch, label, value, optional share per row) with an optional title and closing note; colours come in through props. Showcase story in apps/ui-showcase.

## 1.101.1

- `SideDock` (web): on open it scrolls the whole dock into view (`block: nearest`), so a dock opened near the page top no longer runs past the viewport bottom.

## 1.101.0

- New `SideDock`: a panel docked right of the main content, sticky in the viewport on web (max height = window less the top gap twice, min 320), owning its title, Close (focused on open) and scroll body. Showcase story `SideDock.showcase.tsx`.

## 1.99.2

- `Modal` (web): the focus trap follows the mounted layer, not `visible`, so during the exit animation it no longer pulls focus back into the dialog; after unmount focus returns to the opener, or to `returnFocusID` when the opener was redrawn.

## 1.96.0

- `StatusBadge` opt-in `toneGlyph`: shows the tone's glyph (neutral –, info i, success ✓, warning !, danger ✕) before the label when no `icon` is given, so a check chip never relies on colour alone. `TONE_GLYPH` exported. Defaults unchanged.

## 1.95.1

- `InlineBanner` and `AlertBand`: in light mode a tone scale whose tint equals its main colour, or cannot be measured, gets a light wash mixed from the tone instead of the full colour, so the text reaches 4.5:1.
- `AlertBand`: the reason line is moved toward the theme text until it reaches 4.5:1 on the band.

## 1.95.0

- `ConfirmDialog`: optional `children` slot rendered in `${testID}-slot` between the message and the buttons (web + native); `confirmTestID` / `cancelTestID` unchanged.
- `StickyActionBar`: `dock` prop with the `StickyActionBarDock` enum; `Always` docks the bar to the bottom edge at every width, default `Responsive` keeps the old behaviour.

## 1.83.0

- `TapToOpenPreview`: the toggle overlays the slot so the paper keeps its width; StickyPreview `onSpaceShort` closes an opened preview when it next sticks.
- `TimelineStep` molecule with `StepMarker` and `StepMarkerNumber` atoms and the `StepMarkerState` enum (done, current, upcoming): one step of a vertical numbered progress rail with a connecting line and a body slot.

## 1.82.0

- `SlidingTabs` (MODC-1 r4 QA): on web the underline position is set in the same render as the new active tab (CSS transition slides it), no post-commit Animated hop; the focus ring shows only on `:focus-visible` (keyboard), a pointer click shows none. `TabIndicator.left/width` may be a number on web.
- `TapToOpenPreview`: tap-to-open moved out of StickyPreview into its own wrapper built on `forceCompact`; Open now opens while stuck or with the keyboard up; the Open/Close control is a 44x44 sibling of the slot, never a button around it. BREAKING for `StickyPreview tapToOpen` (removed, use TapToOpenPreview `labels`); StickyPreview gains `autoCompact` (default true).

## 1.80.0

- MODC-1 D-850 "console parts to packages": AlertBand (tone or colours, action slot, wide row), LabelValueLine, KeyValueRows, SectionCard, SectionLabel, ShowAllList + visibleRows (labels as props), SplitColumns (container width) + isSplitAt, ThumbnailSlot. New parts, no change to existing ones.

## 1.77.0

- `SlidingTabs`: underline tabs with a sliding underline on select, hover tone, focus ring, Arrow/Home/End keys and reduced motion; `useTabIndicator` hook.

## 1.71.0

- MODC-1 "Module C unified console" residuals-3 S21-M. `StatusBadge` takes `minWidth: auto`, so in a squeezed row the chip keeps its longest word whole ("Review" no longer breaks to "Revie / w"); a longer label still wraps between words. No API change.

## 1.70.0

- `ListRow`: the `trailing` slot never shrinks and text stays on one line, so an amount no longer wraps mid-number beside a long title; the title shrinks and wraps instead. Non-string trailing nodes sit in a box that never shrinks. Trailing gets testID `<testID>-trailing`.

## 1.69.0

- INV-TAX-2 "Move the tax screen's chart, tiles and fact card into the shared UI packages". New `StatTile` (label, one 24px tabular figure on a 32px line, optional note; grows from a 150px basis). New `FactCard` (title above a bordered surface card) and `FactRow` (strong label, optional notes under it, value on the right; `first` drops the top divider). Colours from the UiProvider theme.

## 1.66.1

- `RecordHeader`: beside the title the actions row takes at most 60% of the width and wraps, so the title and id chips keep the rest (they were squeezed to the space the unwrapped actions left). `actionsStyleOf(compact)` exported.

## 1.65.0

- MODC-1 "Module C unified console" scroll-0 fix. With the scroll spy on, the scroller at its top marks the first section current, even when `initialKey` names a later one or a short first section lets the second cross the activation line (`ScrollViewport` gains `atStart`). The collapsed (chips) layout opens on `collapsedKey` only, else the first chip; `initialKey` no longer applies below the index breakpoint.

## 1.60.1

- Ships the 1.60.0 `SectionIndexLayout` `collapsedKey` change; 1.60.0 never reached npm (its test used a wrong index testID).

## 1.60.0

- MODC-1 D-MC-743 "S-7 owner sighting findings" F1. `SectionIndexLayout` takes `collapsedKey`: the section the collapsed (chips) layout opens on, so a screen whose primary section differs from its first index entry keeps it on screen below the index breakpoint. `initialKey` still marks the wide index. The picked key stays unset until the user picks, so resizing across the breakpoint follows the layout. Optional, default unchanged.

## 1.58.0

- MODC-1 D-MC-728 "Layout gaps in the package". All new props optional, defaults unchanged.
- `UnderlineTabs` takes `activeTextColor` (the selected label on underline tabs, the selected chip's ink) and `activeFillColor` (the selected chip's fill and border). Defaults stay theme `colors.text` / `colors.background`.
- `DayCard` takes `layout` (`DayCardLayout.Grouped`, the default, one shared card; or `Separate`, one card per child, 12 px radius, 8 px gap, testIDs `<id>-item-<n>`). New export `DayCardLayout`.

## 1.57.0

- MODC-1 D-MC-728 "Layout gaps in the package". All new props optional, defaults unchanged.
- `StickyActionBar` takes `bleed`: below the breakpoint the bar pulls that many px past each side, cancelling the page's side padding so it docks full width.
- `Section` takes `narrowPadding` and `breakpoint`: the padding used below the breakpoint (default 768); `padding` stays the wide value.
- `SegmentedControl` takes `stretch` (full width, equal segments), `variant` (`SegmentedVariant.Raised` default, `Filled`) and `selectedColor` (Filled fill, default theme text colour; label on the surface colour).
- `UnderlineTab` takes `icon`: a node rendered before the label in the underline strip.

## 1.56.0

- `SectionIndexLayout` takes `activeColor`: the fill of the active chip (narrow) and the bar of the active index item (wide). `SectionChips` and `SectionIndex` take it too. Default unchanged (theme `colors.text`).

## 1.55.2

- INV-QA-LOW-1 D-INV-QA-2 "Title heading role in the package". `AppText` with `TextKind.Title` renders `accessibilityRole="header"` and `aria-level` 1 (an `<h1>` on web), so screen titles are announced as headings. Other kinds unchanged.

## 1.54.0

- MODC-1 D-MC-710 "Shared parts in packages", UI-PKG-FIRST-1. New `StickyActionBar`: page actions pinned to the bottom edge when narrow (web `position: sticky`, bottom padding 12 px + `bottomInset` + `env(safe-area-inset-bottom)`; native pads by the inset), an inline end-aligned row when wide (`breakpoint`, default 768); role toolbar with the caller's label. New `PageHead` (title + subtitle left, actions right, actions wrap below on narrow screens; testIDs `<id>-title`, `<id>-actions`). `DayCard` takes `badgeFill` (`DayBadgeFill` Solid, the default, or Tint: tone tint step 100 with deep ink, solid fallback) and `badgeIcon` (ui-icons name, e.g. `clock`); badge testID `<id>-badge`. `SectionIndexLayout` takes `indexWidth` (default `SECTION_INDEX_WIDTH` 200); `SectionIndex` takes `width`. `ToggleSection` takes controlled `open` + `onOpenChange`. `Section` takes `padding` (number or `{ vertical, horizontal }`). New export `resolveTintColors`. All additive; defaults unchanged.

## 1.53.0

- U6-F17 "Pay copy icon buttons", UI-PKG-FIRST-1. `CopyValueRow` takes `copyControl` (`CopyControl` Text, the default and unchanged, or Icon): Icon draws a 44 px outline `IconButton` with the copy glyph, named `<action>: <label>` with the copy hint; after a press the copied / failed word shows beside the glyph until the feedback time ends.

## 1.52.0

- MODC-1 D-MC-705 "Chip jump row for the applicant page", UI-PKG-FIRST-1. `UnderlineTabs` takes `variant` (`TabsVariant` Underline, the default, or Chips): Chips draws each tab as a pill (selected = filled with the theme text colour and background ink, others = 1 px border outline, radius full, >= 44 px hit box) with the count after the label. `chipOverflow` (`ChipOverflow`, default Scroll) scrolls the row sideways at 360 with the end-edge fade, or Wrap wraps it. Every chip keeps role tab with the selected state as `accessibilityState` and `aria-selected`; the row is one labelled tablist.

## 1.51.0

- INV-BILLS-1 D-BILLS-9 "Every Bills UI part is shared", UI-ATOMIC-1. New molecule `CopyValueRow` (label, value, copy button that shows copied / failed through `useCopyToClipboard`; `emphasis` `CopyRowEmphasis` inline or prominent with a wide button; `copyValue` copies a different string than shown, e.g. an IBAN without spaces; `monospace`). New organism `TransferSlip` (amount and recipient lead, copy rows as children, optional `footer`). New molecule `TotalsStrip` (`TotalsItem[]` over `FigureStrip`, `TotalsTone.Alert` colours the value). New organism `ListDetailLayout` (list beside the chosen record from the breakpoint, one pane below it chosen by `narrowPane` `ListDetailPane`; `resolveListDetailPanes`). All labels are pre-localized props.

## 1.50.0

- `SplitPanes` takes `startWidth`: fixes the start pane (a list rail) at that width while side by side, like `endWidth`; stacked it stays full width.
- `rowSelection(isDesktop, rowKey, { selectedKey, shownKey })`: desktop marks the shown row with `AccentBar`, a phone outlines only the tapped row (`Outline`). From invoice-web (INV-EXTRACT-1 W12).

## Unreleased

## 1.49.2
- Breadcrumb and UnderlineTabs take an optional `accessibilityHint`, passed to the strip element.

## 1.49.1
- IdChip: `value` may be null or empty; the chip then copies nothing, is disabled and hides the copy glyph (was: copied the placeholder).

MODC-1 D-MC-641 "One page layout for all pages", UI-ATOMIC-1.

- New organism `SectionIndexLayout`: from `SECTION_INDEX_BREAKPOINT` (1024) an "On this page" index (molecule `SectionIndex`) beside every section stacked, a press scrolls to its section; below it a wrapping row of chips (molecule `SectionChips`) shows one section at a time, the first by default, so nothing is removed. Hit boxes >= 44 px; labels are pre-localized props. Options, defaults keep the plain behaviour: `density` (`SectionDensity` comfortable or dense gaps), `stickyIndex` (web, default false), `chipOverflow` (`ChipOverflow` wrap or scroll).

## 1.44.0

MODC-1 "Module C unified console" (AC-UI-1, AC-UI-7), UI-ATOMIC-1 "Reuse first, extract what is new, layer atom / molecule / organism".

- `StatusBadge` takes `tone` (`BadgeTone`: neutral, info, success, warning, danger) with the fill from the theme scale main (or deep) step and the ink from `resolveOnBrand`, so text is >= 4.5:1; `color` / `backgroundColor` are now optional and still win when passed. A tone no theme fill can carry falls back to theme text on the elevated surface. ui-tables `StatusTone` is to map onto `BadgeTone`.
- New atom `CountBadge`: a count pill capped as `max+` (default 99), hidden at zero unless `showZero`, tone from `BadgeTone`. Plain text, no live region; new i18n key `common.countBadgeLabel` (`{{p1}}` = count).
- New organism `SplitPanes`: two panes side by side or stacked (`SplitLayout` auto / stack / side); side by side each pane has `minWidth: 0` so its text wraps at 360 (TEXT-FIT-1).

## 1.39.0

INVOICE-6 "Ready-to-send invoice emails with contacts and a sent log", UI-COMPOSE-1 "Extract shared UI from the start": extracted from invoice-web.

- New `SideSheet`: a panel from the bottom on a phone and from the right at the wide breakpoint, with `title`, a scrollable body and a required `footer` slot. Closes on scrim, Escape and hardware back; traps focus, names the initial focus with `initialFocusTestID`, returns focus to the opener and locks page scroll.
- New `LAYOUT_TEST_IDS.sideSheet`.

## 1.38.2

DROPDOWN-WIDTH-1 "A menu opened from a compact trigger is wide enough to read".

- `ModalDropdown` with `renderTrigger` and no `menuMinWidth`: the inline menu is now at least 160px wide. An explicit `menuMinWidth` still wins; a default-trigger field keeps its trigger width.

## 1.37.0

INVOICE-FU-9 "INVOICE-5 shared look leftovers", AC-PAGE-1.

- New `PageFrame`: lays children out at a fixed page size (`A4_PAGE` 794x1123 by default, `pageSize` configurable) and scales the page down to the container width, never up, so line breaks match the printed page.
- New `pageScale` / `scaledFrame` helpers for the scale math.

## 1.34.0

INVOICE-3 "Invoice interface over a user-chosen folder": extracted from invoice-web.

- New `AppText` + `TextKind`: text in six fixed sizes.
- New `ScreenColumn`: the bounded, centred column a screen sits in.
- New `useIsWideViewport`: the hook form of `isWideWebViewport`.
- `Section` gains `variant` (`SectionVariant.Card`), `testID`, and `style` widened to `StyleProp<ViewStyle>`. Default look unchanged.


## 1.32.0

### Added

- `StatusBadge` `icon`: an optional decorative slot before the label. INVOICE-3 "Invoice interface over a user-chosen folder".
- `StickyPreview`: sticks to the top of the visible viewport; shows its `full` slot, or its `compact` slot once scrolled past, while the on-screen keyboard is open, or on `forceCompact`.
- `useVisibleViewport`, `isKeyboardOpen`: read the Visual Viewport offset and keyboard state.

## 1.30.0

### Added

- `ModalDropdown` `menuHeading`: a visible, non-focusable heading (role heading) at the top of the open
  menu or modal; it also becomes the menu's accessible name. KEFI-EDITOR-HEADER-1 "Compact the landing editor header".

## 1.29.0

### Added

- `Modal` `initialFocusTestID`: the testID of the control focused when the dialog opens (web), for
  FOCUS-1 "Every screen names its initial focus". `useFocusTrap` takes it as an optional 3rd argument.

### Fixed

- `useFocusTrap` no longer steals focus from a child that set `autoFocus`: the first-focusable
  fallback runs only when focus is not already inside the dialog (kefi-web create-attendee modal
  opened on its close button). Focus restore on close skips an element that lives inside the dialog.

## 1.26.3

### Fixed

- `ModalDropdown` / `InlineMenu`: a closed-but-still-fading popover was INTERACTIVE for the whole
  120ms exit animation — no `pointerEvents`, no `aria-hidden` — so a fast second click could select
  an option from a menu the user had already dismissed, and screen readers still saw the options.
  The popover now goes inert the instant `isOpen` goes false (`aria-hidden` on the menu node,
  `pointerEvents: 'none'` on the animated wrapper, and the select handler refuses a closed menu).
  The fade is unchanged. Covered by `ModalDropdown.openState.test.tsx` — the fade is held open
  deliberately, since the reduced-motion test harness collapses it to 0ms.

## 1.26.2

### Fixed
- **`useAnchorTracking` no longer re-renders an open menu whose anchor has not moved.** `readAnchorRect`
  returns a fresh object on every measurement, and the hook wrote it to state unconditionally, so
  `Object.is` never matched and React re-rendered on every scheduled measurement. Because the hook's
  own `ResizeObserver` watches `document.body` — which the menu is portalled into — the re-render
  could re-arm the observer that caused it, giving a self-sustaining loop (`Maximum update depth
  exceeded` under test). In a browser the menu's box never settled, which Playwright reports as
  "element is not stable" and then "element was detached from the DOM"; it broke every click on a
  `navbar-overflow-menu` option. The rect is now compared BY VALUE, so an unmoved anchor writes no
  state. Pinned by `src/ModalDropdown/useAnchorTracking.stability.test.tsx`.

## 1.26.1

### Fixed

- **`ModalDropdown` (popover variant) — a CLOSING menu no longer swallows the next keystroke.**
  `InlineMenu` hard-coded `enabled: true` for `useMenuKeyboard`, so its DOCUMENT-CAPTURE keydown
  listener lived as long as the component was MOUNTED — and `ModalDropdown` deliberately keeps it
  mounted past logical close so the exit fade can play. For that whole window the trigger already
  reported `aria-expanded="false"` while a live handler `preventDefault()`ed and
  `stopPropagation()`ed the user's Enter, so react-native-web's `<button>` never received the
  browser-synthesised click and the menu could not be reopened from the keyboard.

  The menu's keyboard now follows the owner's LOGICAL open state, threaded down as a new required
  `isOpen` prop on `InlineMenu`, rather than its mount. MOUNTED IS NOT OPEN.

  Note for anyone extending this: passing `menuAnim.mounted` as `isOpen` reproduces the same bug
  one level up, and there is a test that fails if you do.


## 1.26.0

**New `BuildInfoFooter` — a small, themable "which build am I running?" caption for the portals.**

The FE half of the "know what's deployed" work: every RN-web portal can now show a compact,
unobtrusive footer like `v<buildVersion>` (optionally `· api <sha7>`). `@dloizides/pwa-sw` already
stamps a per-build `BUILD_VERSION` into the generated service worker, but that value lives only
inside `service-worker.js` and is not exposed to page runtime — so the component stays dumb and
takes the build id as a prop (each app inlines it at build time, e.g. `EXPO_PUBLIC_BUILD_VERSION`).

- **`BuildInfoFooter`** — props `buildVersion` (required), optional `apiBaseUrl` (best-effort GET
  `${base}/version` → `.commit`, appended as `· api <sha7>`; any failure silently shows the version
  alone), optional `apiCommit` (skip the fetch), `fetchImpl` (test seam), plus the usual `testID` /
  `accessibilityLabel` / `accessibilityHint` / `style`. Muted caption via the theme's
  `textSecondary` — no raw colours.
- New exports: `formatBuildInfo`, `shortenCommit`, `trimTrailingSlash`, `useApiCommit`,
  `BUILD_INFO_PREFIX`, `API_COMMIT_SEPARATOR`, `VersionResponse`.
- New kit i18n key `LAYOUT_I18N.buildInfoHint` (`common.buildInfoHint`) and testID
  `LAYOUT_TEST_IDS.buildInfoFooter` (`build-info-footer`).

## 1.24.0

**The inline dropdown popover now stays inside the viewport — a floored menu can no longer spill off the right edge.**

`buildPortalPopoverStyle` positioned the fixed popover at `left: rect.left` with no horizontal
clamp. That was fine while the menu matched its trigger's width, but a COMPACT trigger with a
`menuMinWidth` floor (e.g. the `@dloizides/ui-nav` "More ▾" overflow menu, whose trigger sits near
the right of the bar) opens a menu WIDER than its trigger — which then extended past the right edge
of the viewport and clipped its lower/right content ("some items get hidden").

- **`buildPortalPopoverStyle(rect, minWidth, viewportWidth?)`** takes an optional `viewportWidth`.
  When given, the popover's `left` is clamped so its right edge clears `MENU_VIEWPORT_MARGIN` (8px) —
  sliding it left, right-aligning it to the trigger in the limit — while never crossing the left
  margin. `viewportWidth = 0` (the default, and the native/pure path) keeps the exact prior
  trigger-anchored behaviour, so every existing caller is unchanged.
- **`InlineMenu`** passes `window.innerWidth` on web (re-read whenever the tracked trigger rect
  re-measures on scroll/resize); native is untouched.
- New export `MENU_VIEWPORT_MARGIN`.

## 1.23.0

**Modals, the dropdown popover and the accordion body now ANIMATE on web — adopts `@dloizides/ui-motion`.**

On react-native-web, RN's `Modal animationType` and `LayoutAnimation` are effectively no-ops, so
`Modal`, `ModalShell`, the `ModalDropdown` popover and the `Accordion` body all SNAPPED open/closed
on the web build (all 7 portals). This wires those surfaces to `@dloizides/ui-motion`, which drives
enter/exit with RN `Animated` (works on web AND native) and collapses every animation to instant
under the OS "reduce motion" preference. **No public APIs changed** — every prop, testID and a11y
attribute is identical; this is a purely visual upgrade.

- **`Modal`** — the backdrop now **fades** (opacity) and the panel **fades + scales in** (0.96→1) on
  open, reversing on close, via `useEnterExit`. The RN `Modal` host is kept **mounted through the
  exit** (driven by `useEnterExit`'s `mounted` flag, not `visible`) so the close animation can play
  instead of the host unmounting instantly — the trick that made `animationType` a no-op on web. The
  scrim moved to its own animated layer behind the tap-catcher; close-on-backdrop, Escape, focus
  trap, scroll-lock and every testID are unchanged.
- **`ModalShell`** — the full-screen sheet **fades + scales in** on open (replacing the native-only
  `animationType="slide"`), mounted through the exit the same way.
- **`ModalDropdown`** — the popover (the inline anchored menu on web-desktop, the centered modal on
  mobile/native) **fades + scales in** from the anchor on open (`transformOrigin: top`), with a snappy
  ~120ms curve so the close reads as near-instant. `useAnchorTracking`, the web portal, keyboard nav
  and outside-click detection are untouched (the fade/scale rides an INNER wrapper so the popover's
  own DOM node — which the outside-click/portal logic depends on — is unchanged).
- **`Accordion`** — the item body now renders inside ui-motion's **`<Collapse>`** (measured, animated
  height) instead of RN `LayoutAnimation`, so the body animates on web too. The chevron rotation is
  unchanged. Behaviour note: `<Collapse>` keeps the body **mounted at all times** (clipped to height 0
  when closed) so `aria-controls` always resolves and screen readers reach the content — the open
  state is conveyed by the header's `aria-expanded` (the value handed to `<Collapse open>`). The
  internal `accordionAnimation.ts` (`LayoutAnimation` helper) was removed.
- **New dependency `@dloizides/ui-motion` (`^1.0.1`)** — the shared RN/RN-web motion kit
  (`useEnterExit`, `Collapse`, reduced-motion-aware).

Additive and back-compatible for consumers. Covered by the existing `Modal`, `ModalShell`,
`ModalDropdown` (web + native) and `Accordion` suites; the accordion tests now assert open state via
`aria-expanded`/the `Collapse` container rather than body-text presence (the body is always mounted).
The Jest env is pinned to reduced-motion so enter/exit resolve synchronously in tests.

## 1.22.0

**Two shared modal primitives: a themed centered `Modal` dialog and a `ConfirmDialog` popup.**

Until now the kit had no shared centered dialog — only `ModalShell` (a full-screen slide-up sheet)
and `ModalDropdown` (a selector). Each portal hand-rolled its own edit dialog (e.g. kefi-web's
`PromoterActionModal`) and confirmed destructive actions with an ugly inline table row. These two
primitives replace both, so all 7 portals share one accessible, themed implementation.

- **New component `Modal`** — a centered dialog overlay for RN + RN-web: a scrim, a rounded themed
  surface, an optional header (`title` + a top-right **✕ close** — a 44dp `IconButton` with a web
  `tooltip`/aria-label "Close"), a scrollable body (`children`), and an optional `footer`. Dismissal
  funnels to `onClose` from four routes: the ✕, a **backdrop** press, **Escape** on web
  (`useEscapeKey`), and the hardware back button on native (RN `Modal`'s `onRequestClose`). It is
  `role="dialog"` + `aria-modal` (`accessibilityViewIsModal`), **focus-trapped** on web
  (`useFocusTrap`, restoring focus to the opener on close) and **scroll-locked** (`useScrollLock`).
  Props: `visible`, `onClose`, `title?`, `children?`, `footer?`, `size?` (`sm`/`md`/`lg`, default
  `md`), `showClose?` (default `true`), `testID?` (default `modal`), `accessibilityLabel?`. testIDs:
  `${testID}-close`, `${testID}-backdrop`. All colours read from `useUi()` — no raw literals.
- **New component `ConfirmDialog`** — built ON `Modal`, for confirmations. Renders the `message`
  plus a Cancel + Confirm button row (from `@dloizides/ui-buttons`). `destructive` paints the
  Confirm with the `danger` (red) variant for irreversible actions. **Cancel is first in the DOM so
  the focus trap lands on the SAFE action**; the ✕ is hidden (Cancel is the explicit dismiss). While
  `busy`, Confirm shows a spinner and Cancel is disabled. Cancel / backdrop / Escape → `onCancel`.
  Props: `visible`, `title`, `message`, `confirmLabel?`, `cancelLabel?`, `destructive?`, `onConfirm`,
  `onCancel`, `busy?`, `testID?` (default `confirm-dialog`). testIDs: `${testID}-confirm`,
  `${testID}-cancel`, `${testID}-message`.
- **New exported type `ModalSize`** (`'sm' | 'md' | 'lg'`) — a plain string union (matching the
  kit's `ButtonSize` convention; no `const enum` crosses the package boundary).
- **New i18n keys** the host must provide: `common.close` (✕ label), plus for `ConfirmDialog`
  defaults `common.confirm` / `common.confirmHint` / `common.cancel` / `common.cancelHint`. Reuses the
  existing `common.closeDialogHint`, `common.dialog`, `common.dismissDropdown(Hint)` keys.
- **New peer dependency `@dloizides/ui-buttons` (`>=1.8.0`)** — `ConfirmDialog` reuses its `Button`,
  `Modal` reuses its `IconButton` for the ✕, rather than reinventing button chrome.

Additive: `ModalShell`, `ModalDropdown` and every existing export/selector are untouched. Covered by
`Modal.test.tsx`, `ConfirmDialog.test.tsx`, `useEscapeKey.test.ts`, `useScrollLock.test.ts`.

> Note: `@dloizides/ui-feedback` also exports a lighter `ConfirmDialog` (no ✕ / Escape / focus-trap,
> own buttons). This ui-layout one is the richer, `Modal`-based dialog the portals should adopt.

## 1.21.0

**The collapsed `Tabs` menu can now present as a HAMBURGER (☰) — the universal mobile-nav affordance.**

The collapsed organizer nav reads better on a phone as a ☰ hamburger than as a caret field.
This adds an opt-in so a consumer can choose either presentation; the default is unchanged.

- **New opt-in prop `ModalDropdown.showHamburger?: boolean` (default `false`).** When set, the
  DEFAULT trigger renders a ☰ glyph LEADING the active option's label, with the same bordered
  field box, theme tokens and ≥44dp (`MIN_TOUCH_TARGET`) hit target as the caret variant. It
  **takes precedence over `showCaret`** (a hamburger already IS the "this is a menu" cue, so the
  trailing caret would be redundant) and, like `showCaret`, is ignored when a custom `renderTrigger`
  is supplied. The glyph is a font character (U+2630) — no icon package enters this contract-pure
  kit — and its colour comes from `colors.textSecondary` (no raw literals). It is decorative: the
  trigger's `aria-label` still names the control, so screen readers do not announce the glyph.
- **New exported enum `TabsCollapsedTrigger { Caret, Hamburger }`** + new optional prop
  **`Tabs.collapsedTrigger` / `TabsMenu.collapsedTrigger` (default `Caret`).** Selects how the
  COLLAPSED (mobile) tab menu trigger presents; only affects the collapsed form, the wide pill
  strip is identical either way. Exported as a regular (runtime) enum for the same reason as
  `DropdownVariant` — a `const enum` cannot cross the published-package boundary under
  `isolatedModules`.

Backward-compatible: two new optional props + one new enum, all defaulting to the prior behaviour;
no testID/selector changes. Per-tab E2E selectors (`{idPrefix}-menu` trigger, `{idPrefix}-tab-{key}`
/ descriptor option testIDs) are untouched. No new i18n keys (the existing `common.tabsMenuHint`
serves both presentations). Covered by component tests (`ModalDropdown.test.tsx`,
`Tabs.collapsed.test.tsx`).

## 1.20.0

**The collapsed `Tabs` menu now READS as a menu — a caret affordance + guaranteed focus.**

On the live phone-width organizer nav (`app.kefi.dloizides.com/organizer/passes`) the
collapsed trigger showed only the active label ("Passes") with no menu cue — styled like a
static chip/pill — so users could not tell it was a section switcher. This adds a clear
menu affordance and locks in keyboard focusability.

- **New opt-in prop `ModalDropdown.showCaret?: boolean` (default `false`).** When set, the
  DEFAULT trigger renders a ▾ caret pinned to its trailing edge that rotates to point up
  while the menu is open, with a ≥44dp (`MIN_TOUCH_TARGET`) hit target and the existing
  bordered field box + theme tokens. **Every existing field-style dropdown in the kit is
  unchanged** because the caret is off by default, and it is ignored when a custom
  `renderTrigger` is supplied (that caller owns its own visuals). The caret is a font glyph
  (U+25BE), so no icon package enters this contract-pure kit, and its colour comes from
  `colors.textSecondary` (no raw literals). It is decorative — the trigger's `aria-label`
  still names the control, so screen readers do not announce the glyph.
- **`TabsMenu` opts into `showCaret`**, so the collapsed `Tabs` section switcher now looks
  like a proper control instead of a chip. No change to the public `Tabs` / `TabsMenu` API.
- **Focusability:** under react-native-web the trigger renders as a native `<button>`
  (role=button, no `tabindex="-1"`), so it is keyboard-reachable and Enter/Space activate
  it. A regression test asserts the collapsed trigger is not `tabindex="-1"`. (The
  `tabindex="-1"` seen on the live DOM came from the older deployed version; it does not
  reproduce on this source — proven by the rendered-DOM assertion, not assumed.)

Backward-compatible: one new optional prop, no testID/selector changes. Per-tab E2E
selectors (`{idPrefix}-menu` trigger, `{idPrefix}-tab-{key}` / descriptor option testIDs)
are untouched. No new i18n keys.

`ui-showcase` does not yet import `Tabs`/`ModalDropdown` (only `SegmentedControl`,
`CopyableId`, `TruncatedText`), so this is covered by component tests
(`ModalDropdown.test.tsx`, `Tabs.collapsed.test.tsx`); a showcase specimen is a follow-up.

## 1.19.0

**`Tabs` collapses to a real mobile menu below a breakpoint.**

On a phone the horizontal pill strip "is not a real menu and not mobile friendly" — a
scrolling chip row is hard to use with 7–8 tabs (the kefi organizer dashboard:
Overview / Passes / Attendees / Promoters / Door / Ledger / Messaging / Settings). `Tabs`
now renders responsively:

- **Wide (>= `collapseBelow`, default 768, web only):** the existing horizontal
  `role=tablist` / `role=tab` strip — unchanged, fully backward-compatible.
- **Narrow (< breakpoint) or native:** a genuine menu — a trigger button showing the
  active section that opens a vertical list of all sections. Delegates to the kit's
  existing `ModalDropdown` (menu/listbox semantics, focus trap, dismiss backdrop, dual-
  platform a11y) rather than reimplementing a dropdown.

Backward-compatible: the public API is unchanged except one new optional prop,
`collapseBelow?: number` (default = the shared kit breakpoint, 768; pass `0` to keep the
row on any web width, or a large number to force the menu). The collapse threshold reuses
the SAME viewport rule (`MENU_BREAKPOINT`) that `ModalDropdown` uses for its menu-vs-modal
split, so the whole layout kit changes shape at one consistent breakpoint.

**E2E survival:** per-tab selectors keep working in BOTH modes. Each collapsed menu row's
`testID` is the tab descriptor's own `testID` when supplied, otherwise the same
`{idPrefix}-tab-{key}` pattern the wide strip uses for its tab element ids (the menu must
be opened first, as with any select). Requires one new host i18n key,
`common.tabsMenuHint` (the accessible hint on the collapsed trigger).

## 1.17.0

**New `Tabs` primitive — a controlled tabbed section shell.**

Adds `Tabs`: a wrapping/scrolling pill tab strip plus the active tab's panel, wired
as a proper `tablist` / `tab` / `tabpanel` (aria-selected, aria-controls,
aria-labelledby). Controlled (`activeKey` + `onChange`), so the selected tab can be
driven from a route param or storage. Labels are pre-localized strings; colours read
from the `@dloizides/ui-feedback` theme (no FM/router/store imports), consistent with
the rest of the kit.

Extracted so the seven portals share ONE tab shell instead of hand-rolling a bar per
app — first consumer is the kefi-web organizer dashboard, split from one enormous page
into menu tabs.

## 1.16.1

**`Heading` supports levels 1-6 instead of `<h1>` only.**

`Heading` rendered `<h1>` unconditionally, so any screen needing sub-structure either
shipped multiple `<h1>`s or avoided the component. The Digital Kin guide editor did the
latter — styled `<Text>` instead — and shipped **zero headings**: measured on the live
CMS, `document.querySelectorAll('h1,h2,h3,h4,h5,h6').length === 0` for the entire page.

So there was no `<h1>` naming the guide being edited and nothing marking the steps
section. Screen-reader users could not navigate by heading, and styling was standing in
for structure.

After: `h1` names the guide, `h2` marks the steps section, `h3` per step.


## 1.15.1

- **Fix (`CopyableId` truncated the value with room to spare).** 1.15.0 gave the value wrapper
  `flexShrink: 1`, which makes it SHRINK-WRAP its content — so the width the component measures to
  decide how much to show was derived from the very string it was computing: truncate → wrapper
  narrows → re-measure smaller → truncate harder. Verified in Chrome via `apps/ui-showcase`: a
  506px-wide container and a 306px one rendered the SAME 196px string, i.e. a 36-character GUID was
  cut to 26 characters with ~300px going unused.

  The wrapper is now `flex: 1`, so it fills the row's leftover width and its size is independent of
  its content. Re-verified at four widths: 520px and 320px now render the full 36-character GUID
  untruncated; 200px and 120px middle-truncate with both ends intact, and nothing overflows.

  This is the SAME failure mode `useAvailableWidth` documents for `TruncatedText` (measure the
  parent, never the element, or the output feeds back into the input) — reintroduced one level up
  by the new wrapper. Unit tests cannot catch it: the truncation helpers are pure and passed
  throughout, and jsdom reports zero widths, so only a real browser shows it.

- **New: `CopyableId` accepts `style`** for its outer container. Hosts need this to give the
  control a width that does not derive from its own content (a `flexBasis`, a `width`, or
  `flex: 1`) — without one, a shrink-to-fit parent reintroduces the feedback loop above at the
  host level. Documented on the prop.

## 1.15.0

- **New: `CopyableId`** — show a long machine identifier (a GUID, a reference, a correlation id)
  so a human can both READ enough of it to tell two apart and TAKE it in one action. Composes the
  existing `TruncatedText`, so the middle-truncation work is reused rather than re-derived.

  Driven by the AML console needing to surface a screening ID an analyst can copy and re-screen
  with, but it is deliberately domain-free: every portal has identifiers it currently either hides
  or dumps raw into a table cell.

  Three things this gets right that a naive copy button does not:

  1. **It copies the FULL value, never the display string.** A truncated GUID that a user
     hand-selects yields `3f2a9c81…d4e7`, ellipsis and all, which silently fails wherever it is
     pasted. Showing a truncated identifier with no copy affordance is strictly WORSE than not
     showing it. The full value is always the accessible name and the web tooltip.
  2. **Middle truncation, not tail.** Two GUIDs from one table share a prefix far more often than
     intuition suggests, and `numberOfLines={1}` renders them IDENTICALLY. The tail is what tells
     them apart, so both ends survive.
  3. **A failed copy is SHOWN, not swallowed.** `navigator.clipboard` is not merely unreliable —
     it is `undefined` outside a secure context, which is how every staging box and LAN preview in
     this fleet is served, i.e. exactly where people hand-test. `copyText` therefore falls back to
     `document.execCommand` over an off-screen textarea, and returns a boolean rather than
     assuming. On total failure the control renders a distinct `common.copyFailed` state; a silent
     failure would leave the user believing they hold an identifier they do not.

  The status is carried in the control's accessible **NAME**, not its hint, because
  `accessibilityHint` is dropped by react-native-web and never reaches the DOM — a screen-reader
  user would otherwise get no confirmation at all.

  No native clipboard dependency is taken. Hosts on React Native inject a `writer`
  (`Clipboard.setString`); an injected writer that throws falls through to the DOM paths.

  New `LAYOUT_I18N` keys — hosts binding a missing-key guard to that map (as aml-v2 does) will
  fail their catalog test until these are defined: `common.copy`, `common.copyHint`,
  `common.copied`, `common.copyFailed`, `common.copyableIdHint`.

## 1.12.2

- **Fix (`TruncatedText` STILL did not middle-truncate; 1.12.1's fix was the wrong mechanism).**
  1.12.1 moved the `onLayout` measurement from the `<Text>` to a wrapping `<View>`. Verified in
  Chrome: that did not fire either, and neither did a `ResizeObserver` on the same node — zero
  callbacks from all three mechanisms under react-native-web 0.21.

  Width now comes from `useAvailableWidth`, which on web reads the **parent's** inner width
  straight off the DOM in a ref callback, plus a `resize` listener. The parent is measured
  rather than the element because the element shrink-wraps its own text, so measuring it would
  feed the output back into the input and oscillate. Native keeps `onLayout`, where it works.

  Confirmed in Chrome at four container widths — the same URL renders as
  `timesofindia.indiatimes.com/cit…ties/articleshow/114237788.cms` (520px) down to
  `timeso…88.cms` (120px), with no element exceeding its container at either a 1400px or a
  420px viewport.

  Note for anyone extending this: unit tests cannot catch this class of bug here. The
  truncation helpers are pure and passed throughout all three versions; what was broken was
  whether the measurement ever ran in a real browser.

## 1.12.1

- **Fix (`TruncatedText` did not actually middle-truncate).** 1.12.0 measured its available
  width with `onLayout` **on the `<Text>` itself, which never fires under RN-web**. The width
  stayed 0, the character budget stayed 0, and the component silently fell back to rendering
  the full string — i.e. to exactly the tail-only CSS ellipsis it exists to replace. It
  compiled, typechecked and passed all its unit tests throughout, because the truncation
  helpers are pure and were never the broken part; only a browser could see it. Measured in
  Chrome at a 120px container: text rendered `timesofindia.indiatimes.com/city/delhi/delhi-…`
  with **no `…` character present** — CSS clipping, not middle truncation.

  The width is now measured on a wrapping `<View>`, which does fire `onLayout`. The overflow
  guarantee was never affected (the element stayed inside its parent in both versions); what
  was lost was the informative half of the behaviour.

## 1.12.0

- **New: `TruncatedText`** — a single-line text/link that middle-truncates to fit its container
  and cannot overflow at any width. Promoted out of the AML console, where a full adverse-media
  article URL rendered as raw `<Text>` and blew out its table row.

  Three things that look like they would solve this and do not, all verified against
  react-native-web 0.21 rather than assumed:

  1. `numberOfLines={1}` alone truncates at the **tail** (RN-web compiles it to
     `text-overflow: ellipsis`). Every URL from one publisher then collapses to the same
     `timesofindia.indiatimes.com/city/de…` prefix and the reader cannot tell the articles
     apart. There is no CSS for middle truncation, so it is computed in JS.
  2. `title={full}` is **silently dropped** — RN-web's `<Text>` forwards only `href`, `lang`
     and `pointerEvents` beyond the shared whitelist. The tooltip is set on the host node
     through a ref instead.
  3. JS truncation alone can mis-estimate an unusual glyph mix, so `numberOfLines={1}` is ALSO
     applied as a hard backstop. Overflow is impossible by construction, not by tuning.

  The full value always stays reachable — as the accessible name and, on web, the native
  tooltip. Also exported: the pure `truncateMiddle` / `formatUrlForDisplay` helpers and
  `ELLIPSIS`.

## 1.11.0

- **Fix (HIGH — 1.10.0's out-of-view close never fired in the real runtime).** 1.10.0 added
  "close the menu once the trigger leaves the viewport". Repositioning worked, but the close was
  measured **against the viewport**, and **RN-web apps never scroll the document** — every screen
  renders inside a `ScrollView`, so scrolling happens in an inner `<div>` and `window.scrollY`
  stays 0 forever. A trigger scrolled out of that inner scroller is invisible to the user while its
  rect sits comfortably inside the viewport, so the check could not fire on any screen of any
  portal. Measured in Chrome: trigger at `top: -37` (fully above the scroller), menu still rendered.
  Visibility is now measured against the **clip window** — the viewport intersected with every
  clipping ancestor — which is what makes it work inside an inner scroll container.
- **Fix: "entirely out of view" was also the wrong threshold.** When a scroll container reaches the
  end of its range the trigger stops with a few pixels still showing (4px in the reported case), so
  "fully out" was *unreachable* and the menu never closed however far the user scrolled. There is
  now a minimum-visible-pixel floor (`MIN_VISIBLE_PX`).
- **Guard: the menu never closes on its FIRST measurement**, so opening a dropdown whose trigger is
  already partly clipped still works; only movement after opening can close it.
- **The zero-area "not laid out yet" guard is unchanged in intent but now provably size-only** — it
  asks about the element's own box, never its position, so it cannot swallow a genuine hidden case.
- **New: `LAYOUT_I18N`** — the manifest of every translation key this package resolves, mirroring
  `TABLE_I18N` / `FILTERS_I18N` from `@dloizides/ui-tables` so hosts can bind an existing
  missing-key guard to it with no new pattern. The kit is fallback-free, so a key a host forgets
  reaches users as a raw dotted name; hand-maintained key lists rot (one portal was found missing
  26 kit keys, another had `common.accordionToggleHint` undefined while `Accordion` was mounted).
  Every `t(...)` call in the package now references the map, and the suite fails on a raw key
  literal or a stale entry — so the manifest cannot drift from the code.
- **Fix: the 1.10.0 CHANGELOG entry was written in cp1252**, leaving the published file invalid
  UTF-8. Re-encoded.
- **No breaking change.** `LAYOUT_I18N` is additive and the key strings are unchanged, so existing
  translation files keep working untouched.

## 1.10.0

Two defects found by browser visual QA of the inline dropdown menu against a live app.

- **Fix (HIGH, affects every consumer): the open inline menu detached from its trigger.** On web the
  menu is portalled to `document.body` with `position: fixed` at the trigger's measured rect.
  `fixed` is viewport-relative, so that coordinate is only valid until something moves the trigger.
  A `scroll`/`resize` listener on `window` was already in place (since 1.7.0) and does handle plain
  scrolling — but it left three real gaps:
  - **Layout changes that fire no scroll event at all** — an accordion above the trigger expanding,
    a sticky header resizing, a banner appearing, an async list rendering. The trigger moved, nothing
    scrolled, no listener fired, and the menu stayed behind. Now covered by a `ResizeObserver` on the
    anchor and on `document.body`.
  - **The trigger leaving the viewport.** Repositioning cannot help here — the menu just follows its
    trigger off-screen and hangs over unrelated content with nothing on screen explaining it. The
    menu now **closes** once the trigger is fully out of view.
  - **Layout thrash.** The handler ran a synchronous `getBoundingClientRect()` (a forced reflow) plus
    a React state update on *every* scroll event. Work is now coalesced into one
    `requestAnimationFrame` per frame.
  Scroll is now observed in the **capture** phase on `document` rather than `window`, so a scroll in
  any ancestor scroll container counts. Tracking moved into a dedicated `useAnchorTracking` hook.
  Native is unaffected (the popover is in-tree and moves with its anchor).
- **Fix (a11y): `accessibilityHint` never reached a screen reader.** The prop is part of the public
  API and every caller passes one, but react-native-web does not map it — the trigger carried
  `aria-label` and `aria-expanded` and **no hint of any kind**, so the text was silently thrown away
  (older react-native-web versions additionally leaked it to the DOM, logging
  `React does not recognize the accessibilityHint prop on a DOM element`). On web the hint is now
  rendered into a visually-hidden node referenced by `aria-describedby` — the same wiring
  `@dloizides/ui-forms`' `Field` uses for its error line — and the RN-only prop is no longer passed
  on web at all. Native still receives `accessibilityHint` unchanged.
- **No API change.** Both fixes are internal; every existing caller benefits without edits.

## 1.9.1

- **Fix (keyboard a11y, affects every consumer): Enter CLOSED the inline menu instead of SELECTING
  the highlighted option.** The trigger keeps DOM focus while the menu is open, and react-native-web
  maps Enter on a focused Touchable to `onPress`. React dispatches that from its ROOT container
  listener — an ancestor of the trigger, but a *descendant* of `document` — so the menu's BUBBLING
  `document` keydown listener ran second: the trigger toggled the menu shut, React unmounted the
  popover, the effect cleanup removed the very listener the event was still travelling toward, and
  `document` never saw the Enter. Keyboard users could open a dropdown and arrow through it but
  could never CHOOSE with the keyboard (mouse selection was unaffected, which is why it went
  unnoticed).
- **Fix:** the menu's key handler now runs in the **capture** phase and `stopPropagation`s the keys
  an open menu owns (↑/↓/Home/End/Enter/Escape), so it runs ahead of React's listener and the
  trigger cannot re-toggle behind it. Found while browser-verifying the AML v2 topbar dropdowns.

## 1.9.0

- **`ModalDropdown`: `menuMinWidth` — a width FLOOR for the open inline menu (additive, optional).**
  The menu matches the TRIGGER's width, which is right for a full-width field but leaves a compact
  anchor (the 1.8.0 `renderTrigger` case: a locale pill, an avatar chip, an icon button) with a menu
  too narrow to read its own option labels — a 52px "EN ▾" pill produced a 52px menu whose rows were
  clipped to a dark strip. `menuMinWidth` floors it; a wider trigger still wins.
- **Backward-compatible:** omitted, the width is the trigger's, exactly as before.

## 1.8.0

- **`ModalDropdown`: `renderTrigger` — a custom ANCHOR slot (additive, optional).** The dropdown's
  default trigger is a bordered field box, which is wrong for a *menu* anchored to a compact chip
  (a locale pill, an avatar/user chip, an icon button). Callers can now supply
  `renderTrigger={({ label, isOpen }) => …}` and own the anchor's visuals entirely; the default box
  is then not rendered. The a11y wrapper stays with the dropdown — `role=button`, `aria-expanded`,
  the accessible label + hint, and the `testID` are still applied — so a custom trigger *cannot*
  drop the accessible contract, and the portalled, keyboard-navigable (↑/↓/Home/End/Enter/Escape),
  never-clipped menu comes along for free.
- **`ModalDropdown`: `optionTestID` — custom per-option testIDs (additive, optional).** Options
  still default to `` `${testID}-option-${value}` ``; a caller turning an existing flat control into
  a dropdown can now keep its established selectors stable
  (`optionTestID={(code) => `lang-${code}`}`).
- **Backward-compatible:** both props are optional and, when omitted, the render tree is unchanged —
  erevna / katalogos / kefi / agora are unaffected and need no markup changes.

## 1.7.1

Fix: the modal-variant dismiss backdrop was a pressable WRAPPING the option buttons,
producing invalid DOM on web ("<button> cannot contain a nested <button>") + a React
console.error. The backdrop is now an absolute-fill SIBLING behind the dialog — same
tap-to-dismiss behaviour, no nesting. No API change.


## 1.7.0

- **`ModalDropdown` inline-menu (`variant={DropdownVariant.Menu}`) z-index / clipping fix.** On
  wide/desktop web the open inline menu painted UNDERNEATH later content (adjacent filter fields,
  the results table, cards) so options were hidden/clipped. Root cause: react-native-web renders
  **every `View`** with `position: relative; z-index: 0`, making each View its own stacking context —
  so the popover's `zIndex: 1000` was trapped inside its anchor / the app's field wrapper and could
  never rise above later-painting siblings.
- **Fix:** on web the menu is now rendered in a **portal to `document.body`** with `position: fixed`
  at the trigger's measured viewport rect (recomputed on scroll/resize) and a high `zIndex`. A portal
  escapes every ancestor stacking context AND every ancestor `overflow: hidden`, so the menu always
  paints on top and is never clipped — the same "menu above the table" outcome as
  `@dloizides/ui-tables` `SizeDropdown`. The anchor wrapper is also lifted to a raised `zIndex` while
  open (defence-in-depth; the primary lift on native).
- **Native-safe:** the portal + `document`/`window` listeners are all behind `Platform.OS === 'web'`;
  native keeps the in-tree `position:absolute` popover + `elevation`. `react-dom` is added as an
  **optional** peer (already present in every react-native-web consumer).
- Outside-click dismissal now consults the portalled popover's own node too, so clicking an option
  still selects (a portalled option is no longer a DOM descendant of the anchor). Keyboard nav
  (↑/↓, Home/End, Enter, Escape), `role="menu"`/`menuitem`, `aria-expanded`/`aria-selected`, and the
  modal variant on narrow/native are all unchanged.
- **Additive / backward-compatible:** the `ModalDropdown` API is unchanged; erevna / katalogos / kefi
  are unaffected.

## 1.6.0

- **Accessibility (WCAG 2.1 AA) hardening — additive + backward-compatible.**
  - `AccordionItem`: the rotating chevron (plain) and leading ▸ marker (boxed) are purely
    decorative — the open/closed state is already on the header via `aria-expanded` — so they are
    now `aria-hidden` / `accessibilityElementsHidden` to keep them out of the screen-reader tree.
  - `Accordion`: the expand/collapse `LayoutAnimation` and the chevron rotation now honour
    `prefers-reduced-motion: reduce`, snapping instantly for users who request reduced motion
    (WCAG 2.3.3, web only).
  - `ModalDropdown`: the trigger now also emits `accessibilityState.expanded` (native parity for
    the existing web `aria-expanded`).

## 1.5.0

- `Accordion` / `AccordionItem` gain a `variant` prop (`'plain' | 'boxed'`, default `'plain'`).
  `plain` is the original borderless look (hairline dividers, right-hand chevron flipping 180° on
  open) — existing consumers render **identically**, no change. `boxed` is the AML v1 console
  `<details>` look: each item is its own bordered, rounded box (spaced by a gap) with a **leading
  ▸ marker** that rotates 90° on open and a muted, 600-weight summary. The full API is preserved
  (controlled/uncontrolled, `allowMultiple`, `defaultOpen`, a11y `aria-expanded`/region, the
  open/close LayoutAnimation + chevron rotation). Additive + backward-compatible.

## 1.4.0

- Add **`SegmentedControl`** — a single rounded pill *track* holding N mutually-exclusive
  segments (the iOS-style segmented / tab toggle). The selected segment lifts onto a raised
  surface (`colors.surface`) with a subtle shadow; the rest stay transparent over the soft
  track (`colors.background`). Promoted from the v1 AML console's `.lf-mode` mode switch so
  erevna/katalogos/kefi share ONE toggle instead of hand-rolling two primary/ghost buttons.
- **Generic over the value union** (`SegmentedControl<'peps' | 'leaders'>`) for a typed
  `onChange`; each segment carries its own `label` / `value` / optional `testID` +
  `accessibilityLabel` / `accessibilityHint`.
- **a11y**: the group renders as a `tablist`, each segment as a `tab` with
  `accessibilityState={{ selected }}` (react-native-web forwards `role` + `aria-selected`).
- **Themed** entirely from the `@dloizides/ui-feedback` theme (surface / background / border /
  text colours); no colour literal except the selected-segment drop shadow.
- **Additive / backward-compatible**: purely new exports (`SegmentedControl`,
  `SegmentedControlProps`, `SegmentedOption`). Existing consumers are unaffected.

## 1.3.0

- Add **`Accordion`** + **`AccordionItem`** — a themed expand/collapse disclosure group that
  replaces per-app hand-rolled `<details>` / expanders (AML "More options" + expandable
  matched-candidate rows, Erevna survey groups, Katalogos menu sections…).
- Compound API: an `Accordion` container owns the open state and shares it with `AccordionItem`
  children via context. Each item = a pressable header (title left, optional `right`
  adornment/badge slot, a rotating chevron) over a collapsible body `region`.
- **Controlled** (`openIds` + `onOpenChange`) **and uncontrolled** (`defaultOpenIds`, plus
  per-item `defaultOpen`). `allowMultiple` (default `true`) vs single-open. Per-item `disabled`.
- **a11y**: header is an accessible `button` (`accessibilityRole="button"`,
  `accessibilityState={{ expanded }}`, web `aria-expanded` + `aria-controls`); body is a
  `role="region"`. Renders as a native `<button>`, so **Enter / Space toggle** it.
- **Themed** entirely from the `@dloizides/ui-feedback` theme (border / surface / text colours),
  no hardcoded palette; renders borderless so it nests inside a `Section` / `Card`.
- **Animated** open/close via a guarded `LayoutAnimation` (web- and native-safe no-op fallback,
  never throws) + an `Animated` chevron rotation. Hook-safe (lazy `useState`, no ref reads in render).
- **Additive / backward-compatible**: purely new exports (`Accordion`, `AccordionItem`,
  `AccordionProps`, `AccordionItemProps`). Existing consumers (erevna / katalogos / aml-v2) are
  unaffected.

## 1.2.0

- `ModalDropdown` can now render as an **inline anchored menu** (native `<select>` feel), not only a
  modal. New `variant?: DropdownVariant` prop (`Menu` | `Modal`) selects the presentation per screen.
- **Responsive default** (when `variant` is omitted): inline `Menu` on wide/desktop web
  (viewport ≥ 768px), `Modal` on narrow/mobile and on any native platform. An explicit `variant`
  overrides the auto choice.
- The inline menu anchors under the trigger, is dismissible via click-outside / `Esc`, is
  keyboard-navigable (↑/↓, `Home`/`End`, `Enter`), scrolls when long, and does not push layout.
  The modal path is unchanged. Both variants share the same option-rendering/selection logic
  (`OptionRow`), so nothing is duplicated.
- **Additive / backward-compatible**: existing `ModalDropdown` callers (erevna / katalogos / aml-v2)
  keep their exact API and now get the inline-on-desktop menu automatically. New export:
  `DropdownVariant` (a runtime enum — deliberately not `const enum`, which cannot cross a published
  package boundary under `isolatedModules`).

## 1.1.0

- Add `ModalShell` — slide-up full-screen modal with a themed header (title + close) and scrollable body.
  Composes `Heading` (this package) + `SvgIcon` (`@dloizides/ui-icons`). This was the batch-1 deferred
  ModalShell, now landed (ui-icons + Heading both shared). Adds `@dloizides/ui-icons` + `react-native-svg`
  as peers.

## 1.0.0

Initial release (Capability Wave C1, batch 5 — the ui-layout pivot after full settings-hub proved
not cleanly extractable). Extracted the proven (erevna+katalogos identical) presentational primitives
that the settings screens (and others) reuse: `Section`, `Heading`, `StatusBadge`, `UpgradePrompt`,
`ModalDropdown` + `useFocusTrap`. Share the `@dloizides/ui-feedback` context (`useUi`). `Heading`
unblocks the deferred ModalShell. `Breadcrumb` deferred (couples to the app's router + breadcrumb map).
