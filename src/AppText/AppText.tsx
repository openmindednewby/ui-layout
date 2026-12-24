import React from 'react';

import { type StyleProp, type TextStyle } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { TextKind } from './TextKind';

export interface AppTextProps {
  kind?: TextKind;
  color?: string;
  style?: StyleProp<TextStyle>;
  testID?: string;
  children: React.ReactNode;
}

const TITLE_HEADING_LEVEL = 1;
const QUIET_KINDS: ReadonlySet<TextKind> = new Set([TextKind.Muted, TextKind.Small, TextKind.Overline, TextKind.Caption]);

const SIZES: Record<TextKind, TextStyle> = {
  [TextKind.Title]: { fontSize: 24, fontWeight: '700', lineHeight: 30 },
  [TextKind.Heading]: { fontSize: 17, fontWeight: '700', lineHeight: 24 },
  [TextKind.Body]: { fontSize: 15, lineHeight: 22 },
  [TextKind.Strong]: { fontSize: 15, fontWeight: '700', lineHeight: 22 },
  [TextKind.Section]: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  [TextKind.Muted]: { fontSize: 14, lineHeight: 20 },
  [TextKind.Small]: { fontSize: 12, lineHeight: 16 },
  [TextKind.Overline]: { fontSize: 11, fontWeight: '600', lineHeight: 16, letterSpacing: 0.66, textTransform: 'uppercase' },
  [TextKind.Caption]: { fontSize: 12, lineHeight: 16 },
};

export const AppText = ({
  kind = TextKind.Body,
  color,
  style,
  testID,
  children,
}: AppTextProps): React.ReactElement => {
  const { theme } = useUi();
  const quiet = QUIET_KINDS.has(kind);
  const isTitle = kind === TextKind.Title;
  return (
    <Text
      accessibilityRole={isTitle ? 'header' : undefined}
      aria-level={isTitle ? TITLE_HEADING_LEVEL : undefined}
      style={[
        SIZES[kind],
        { color: color ?? (quiet ? theme.colors.textSecondary : theme.colors.text) },
        style,
      ]}
      testID={testID}
    >
      {children}
    </Text>
  );
};
