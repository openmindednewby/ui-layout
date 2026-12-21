import React from 'react';

import { Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { FoldCard } from '../FoldCard/FoldCard';
import { BadgeSize } from '../StatusBadge/BadgeSize';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const GAP = 12;

/** Showcase story: a fold card, a folded one, the solid bar look with a count at the right, and the same bar with a tight header inset and a tag count. */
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
    </View>
  );
};
