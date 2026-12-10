import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { resolveTintColors } from '../StatusBadge/toneColors';
import { TextLink } from '../TextLink/TextLink';
import { WidgetCard } from '../WidgetCard/WidgetCard';

const GAP = 8;
const TONES = [BadgeTone.Danger, BadgeTone.Warning, BadgeTone.Success, BadgeTone.Info];
const noop = (): void => undefined;

export interface TintAndLinkShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: a WidgetCard (padding 14, title 14) holding tinted status pills (a theme with no tint step gets a mixed tint) and a plain accent TextLink. */
export const TintAndLinkShowcase = ({ theme }: TintAndLinkShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <WidgetCard footer={<TextLink accessibilityHint="Opens every event" label="View all" testID="tint-link-view-all" onPress={noop} />} testID="tint-link-card" title="Recent activity">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP }}>
        {TONES.map((tone) => {
          const colors = resolveTintColors(theme, tone);
          return <StatusBadge key={tone} backgroundColor={colors.backgroundColor} color={colors.color} label={tone} testID={`tint-link-pill-${tone}`} />;
        })}
      </View>
    </WidgetCard>
  </UiProvider>
);
