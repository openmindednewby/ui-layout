import type { TextStyle, ViewStyle } from 'react-native';

/** Opt-in look of an alert band; an omitted field keeps the default. */
export interface AlertBandLook {
  /** Title runs bold and inline before the reason, in one paragraph in the title colour. */
  inlineTitle?: boolean;
  fontSize?: number;
  lineHeight?: number;
  paddingX?: number;
  paddingY?: number;
  radius?: number;
  /** Width in px of the start-edge accent border. */
  accentWidth?: number;
  /** Colour of the start-edge accent border; the band border colour when omitted. */
  accentColor?: string;
}

/** The band box of a look: padding, radius and the start-edge accent. */
export function lookBoxOf(look: AlertBandLook | undefined): ViewStyle | null {
  if (look === undefined) return null;
  return {
    ...(look.paddingX === undefined ? null : { paddingHorizontal: look.paddingX }),
    ...(look.paddingY === undefined ? null : { paddingVertical: look.paddingY }),
    ...(look.radius === undefined ? null : { borderRadius: look.radius }),
    ...(look.accentWidth === undefined ? null : { borderLeftWidth: look.accentWidth }),
    ...(look.accentColor === undefined ? null : { borderLeftColor: look.accentColor }),
  };
}

/** The text of a look: font size and line height. */
export function lookTextOf(look: AlertBandLook | undefined): TextStyle | null {
  if (look === undefined) return null;
  return {
    ...(look.fontSize === undefined ? null : { fontSize: look.fontSize }),
    ...(look.lineHeight === undefined ? null : { lineHeight: look.lineHeight }),
  };
}
