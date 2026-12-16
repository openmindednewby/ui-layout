import React from 'react';

import { Text } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { SectionDensity } from '../SectionIndexLayout/SectionDensity';
import { SectionIndexLayout } from '../SectionIndexLayout/SectionIndexLayout';

const SECTIONS = ['one', 'two', 'three'].map((key) => ({ key, title: `showcase.sectionBox.${key}`, content: <Text>{`showcase.sectionBox.${key}Body`}</Text> }));

/** Showcase story: the index with its current entry as a tinted box instead of a side bar. */
export const SectionIndexBoxShowcase = (): React.ReactElement => {
  const { colors, palette } = useUi().theme;
  const box = { chip: palette.primary['700'] ?? colors.text, fill: palette.primary['100'] ?? colors.surface, ink: palette.primary['900'] ?? colors.text };
  return <SectionIndexLayout activeColor={box} density={SectionDensity.DensePill} indexHeading="showcase.sectionBox.heading" itemHint="showcase.sectionBox.hint" sections={SECTIONS} testID="showcase-section-index-box" />;
};
