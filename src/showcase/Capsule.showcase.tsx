import React from 'react';
import { View } from 'react-native';

import { Capsule } from '../Capsule/Capsule';
import { CapsuleSize } from '../Capsule/CapsuleSize';
import { CapsuleTone } from '../Capsule/CapsuleTone';

const TONES = [CapsuleTone.Neutral, CapsuleTone.Good, CapsuleTone.Warn, CapsuleTone.Bad, CapsuleTone.Info];
const SIZES = [CapsuleSize.Sm, CapsuleSize.Md];

/** Showcase story: every capsule tone at both sizes, plus the selected capsule. */
export const CapsuleShowcase = (): React.ReactElement => (
  <View style={{ gap: 8 }}>
    {SIZES.map((size) => (
      <View key={size} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {TONES.map((tone) => (
          <Capsule accessibilityHint="showcase.capsule.hint" accessibilityLabel={`showcase.capsule.${tone}`} key={tone} label={`showcase.capsule.${tone}`} size={size} testID={`showcase-capsule-${size}-${tone}`} tone={tone} />
        ))}
        <Capsule accessibilityHint="showcase.capsule.hint" accessibilityLabel="showcase.capsule.selected" label="showcase.capsule.selected" selected size={size} testID={`showcase-capsule-${size}-selected`} />
      </View>
    ))}
  </View>
);
