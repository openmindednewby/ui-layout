import React from 'react';

import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { Accordion } from '../Accordion/Accordion';
import { AccordionItem } from '../Accordion/AccordionItem';
import { FoldArrow } from '../Accordion/FoldArrow';
import { FoldCard } from '../FoldCard/FoldCard';
import { BadgeSize } from '../StatusBadge/BadgeSize';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const GAP = 12;

/** Showcase story: a fold card, a folded one, the solid bar look with a count at the right, the same bar with a tight header inset and a tag count, and a turning arrow over an inner fold whose body has no side inset. */
export const FoldCardShowcase = (): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View style={{ gap: GAP }}>
      <FoldCard hint="showcase.foldCard.hint" testID="showcase-fold-card" title="showcase.foldCard.open">
        <Text>showcase.foldCard.body</Text>
      </FoldCard>
      <FoldCard defaultOpen={false} hint="showcase.foldCard.hint" testID="showcase-fold-card-closed" title="showcase.foldCard.closed">
        <Text>showcase.foldCard.body</Text>
      </FoldCard>
      <FoldCard bar={{ background: colors.text, ink: colors.surface }} hint="showcase.foldCard.hint" right={<StatusBadge toneGlyph label="showcase.foldCard.count" tone={BadgeTone.Success} />} testID="showcase-fold-card-bar" title="showcase.foldCard.bar">
        <Text>showcase.foldCard.body</Text>
      </FoldCard>
      <FoldCard bar={{ background: colors.text, ink: colors.surface }} headerInset={{ y: 0 }} hint="showcase.foldCard.hint" right={<StatusBadge label="showcase.foldCard.count" size={BadgeSize.Tag} tone={BadgeTone.Success} />} testID="showcase-fold-card-bar-tight" title="showcase.foldCard.barTight">
        <Text>showcase.foldCard.body</Text>
      </FoldCard>
      <FoldCard arrow={{ kind: FoldArrow.Turn, color: colors.textSecondary }} hint="showcase.foldCard.hint" testID="showcase-fold-card-turn" title="showcase.foldCard.turn">
        <Accordion>
          <AccordionItem id="inner" look={{ arrow: { kind: FoldArrow.Turn }, bodyInset: { x: 0 } }} testID="showcase-fold-card-inner" title="showcase.foldCard.inner">
            <Text>showcase.foldCard.body</Text>
          </AccordionItem>
        </Accordion>
      </FoldCard>
    </View>
  );
};
