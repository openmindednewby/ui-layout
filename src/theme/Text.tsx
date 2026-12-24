import React from 'react';

import { Text as NativeText, type TextProps } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { textFontOf } from './themeLook';

/** The text every part draws with: it takes the theme's `typography.textFont` when one is set; a font in `style` wins. */
export const Text = React.forwardRef<React.ElementRef<typeof NativeText>, TextProps>((props, ref) => {
  const fontFamily = textFontOf(useUi().theme);
  return <NativeText {...props} ref={ref} style={fontFamily === undefined ? props.style : [{ fontFamily }, props.style]} />;
});

Text.displayName = 'Text';
