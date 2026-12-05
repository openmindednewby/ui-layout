import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { BadgeSize } from '../StatusBadge/BadgeSize';
import { BadgeTone } from '../StatusBadge/BadgeTone';
import { StatusBadge } from '../StatusBadge/StatusBadge';

const GAP = 6;
const TONES = [BadgeTone.Neutral, BadgeTone.Danger, BadgeTone.Warning, BadgeTone.Success, BadgeTone.Info];

export interface StatusBadgeGlyphShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: compact StatusBadge check chips with the tone glyph for every tone. */
export const StatusBadgeGlyphShowcase = ({ theme }: StatusBadgeGlyphShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP }}>
      {TONES.map((tone) => <StatusBadge key={tone} label={`showcase.statusBadge.${tone}`} size={BadgeSize.Compact} testID={`status-badge-glyph-${tone}`} tone={tone} toneGlyph />)}
    </View>
  </UiProvider>
);
