import React from 'react';
import { View } from 'react-native';

import { Capsule } from '../Capsule/Capsule';
import { CapsuleSize } from '../Capsule/CapsuleSize';
import { CapsuleTone } from '../Capsule/CapsuleTone';

const SIZES = [CapsuleSize.Sm, CapsuleSize.Md];
const SAMPLES: { tone: CapsuleTone; label: string }[] = [
  { tone: CapsuleTone.Neutral, label: 'Sandbox' },
  { tone: CapsuleTone.Good, label: 'Approved' },
  { tone: CapsuleTone.Warn, label: 'Pending review' },
  { tone: CapsuleTone.Bad, label: 'Rejected' },
  { tone: CapsuleTone.Info, label: '3 new' },
];
const SELECTED_SAMPLE = 'Active';

/** Showcase story: every capsule tone at both sizes, plus the selected capsule. */
export const CapsuleShowcase = (): React.ReactElement => (
  <View style={{ gap: 8 }}>
    {SIZES.map((size) => (
      <View key={size} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {SAMPLES.map(({ tone, label }) => (
          <Capsule accessibilityHint="showcase.capsule.hint" accessibilityLabel={label} key={tone} label={label} size={size} testID={`showcase-capsule-${size}-${tone}`} tone={tone} />
        ))}
        <Capsule accessibilityHint="showcase.capsule.hint" accessibilityLabel={SELECTED_SAMPLE} label={SELECTED_SAMPLE} selected size={size} testID={`showcase-capsule-${size}-selected`} />
      </View>
    ))}
  </View>
);
