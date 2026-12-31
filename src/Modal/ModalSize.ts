/**
 * Max-width preset for {@link Modal}.
 *
 * A plain string union (NOT a const enum), matching the kit's convention — see
 * `@dloizides/ui-buttons`' `ButtonSize`. Call sites stay ergonomic (`size="md"`) and no
 * const enum crosses the package boundary, where tsup/esbuild inline them unreliably.
 *
 *  - `sm` — compact confirmations / short forms.
 *  - `md` (default) — the general dialog.
 *  - `lg` — wide editors.
 *  - `xl` — a full document page (an A4 sheet at scale 1).
 */
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export const MODAL_SIZE_MAX_WIDTH: Record<ModalSize, number> = { sm: 360, md: 480, lg: 640, xl: 880 };
