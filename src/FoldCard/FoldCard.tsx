import React, { useMemo, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { UiProvider, useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';
import { Accordion } from '../Accordion/Accordion';
import { AccordionItem } from '../Accordion/AccordionItem';
import type { FoldArrowLook } from '../Accordion/AccordionItemLook';

const TRANSPARENT = 'transparent';
const BODY_INSET_X = 16;
const BODY_INSET_BOTTOM = 12;

const styles = StyleSheet.create({
  bar: { borderRadius: 10, overflow: 'hidden' },
  barBody: { gap: 12, marginBottom: -BODY_INSET_BOTTOM, marginHorizontal: -BODY_INSET_X, padding: 12 },
  barTitle: { fontSize: 15, fontWeight: '700' },
  card: { borderRadius: 8, borderWidth: 1 },
  cardBody: { gap: 12 },
  cardTitle: { fontSize: 17, fontWeight: '600' },
});

export interface FoldBarColors {
  background: string;
  ink: string;
}

/** Header padding in px; an axis left out keeps the default (16 at the sides, 12 above and below). */
export interface FoldHeaderInset {
  x?: number;
  y?: number;
}

export interface FoldCardProps {
  title: string;
  hint: string;
  testID: string;
  children: React.ReactNode;
  bar?: FoldBarColors;
  /** Opt-in fold arrow shape and colour; omitted keeps the chevron in the title colour. */
  arrow?: FoldArrowLook;
  headerInset?: FoldHeaderInset;
  label?: string;
  right?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A card whose whole header folds its body; `bar` draws the header as a solid bar in those colours. */
export const FoldCard = ({ title, hint, testID, children, bar, arrow, headerInset, label, right, defaultOpen = true, open, onOpenChange }: FoldCardProps): React.ReactElement => {
  const { theme, t } = useUi();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const isOpen = open ?? ownOpen;
  const id = `${testID}-fold`;
  const ink = bar?.ink ?? theme.colors.text;
  const headTheme = useMemo(() => ({ ...theme, colors: { ...theme.colors, border: bar?.background ?? TRANSPARENT, textSecondary: ink } }), [bar?.background, ink, theme]);
  const headerStyle = useMemo(() => ({
    backgroundColor: bar?.background ?? TRANSPARENT,
    ...(headerInset?.x === undefined ? null : { paddingHorizontal: headerInset.x }),
    ...(headerInset?.y === undefined ? null : { paddingVertical: headerInset.y }),
  }), [bar?.background, headerInset?.x, headerInset?.y]);
  const change = (ids: readonly string[]): void => {
    const next = ids.includes(id);
    setOwnOpen(next);
    onOpenChange?.(next);
  };
  const look = bar === undefined ? [styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }] : styles.bar;
  const body = bar === undefined ? styles.cardBody : [styles.barBody, { backgroundColor: theme.colors.background }];
  const heading = <Text accessibilityRole="header" style={[bar === undefined ? styles.cardTitle : styles.barTitle, { color: ink }]}>{title}</Text>;
  const aside = right === undefined ? undefined : <UiProvider t={t} theme={theme}>{right}</UiProvider>;
  return (
    <View style={look} testID={testID}>
      <UiProvider t={t} theme={headTheme}>
        <Accordion openIds={isOpen ? [id] : []} onOpenChange={change}>
          <AccordionItem accessibilityHint={hint} accessibilityLabel={label ?? title} headerStyle={headerStyle} id={id} look={arrow === undefined ? undefined : { arrow }} right={aside} testID={id} title={heading}>
            <UiProvider t={t} theme={theme}>
              <View style={body}>{children}</View>
            </UiProvider>
          </AccordionItem>
        </Accordion>
      </UiProvider>
    </View>
  );
};
