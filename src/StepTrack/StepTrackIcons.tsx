import React from 'react';

import { StyleSheet, View } from 'react-native';

import { UiText as Text, useUi } from '@dloizides/ui-feedback';

import { STEP_MARK } from './stepMark';
import { StepTrackState } from './StepTrackState';
import type { StepTrackStep } from './StepTrack';

const RING = 42;
const CHIP = 20;
const TILE_RADIUS = 4;
const CHIP_TILE_RADIUS = 3;
const CHIP_EDGE = 2;

const styles = StyleSheet.create({
  chip: { alignItems: 'center', bottom: -5, height: CHIP, justifyContent: 'center', position: 'absolute', right: -7, width: CHIP },
  chipText: { fontSize: 11, fontWeight: '700', lineHeight: 14 },
  detail: { fontSize: 13, lineHeight: 18 },
  item: { alignItems: 'center', columnGap: 12, flexBasis: 150, flexDirection: 'row', flexGrow: 1, minWidth: 0 },
  label: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  ring: { alignItems: 'center', height: RING, justifyContent: 'center', width: RING },
  row: { columnGap: 16, flexDirection: 'row', flexWrap: 'wrap', rowGap: 14 },
  spoken: { height: 1, overflow: 'hidden', position: 'absolute', width: 1 },
  words: { flexShrink: 1, minWidth: 0 },
});

/** The colours of one state: the icon ring, and the small status mark on it. */
export interface StepTone {
  ring: string;
  mark: string;
}

/** Opt-in look of a step track: each step is an icon in a ring or tile with a small status mark. */
export interface StepTrackIconLook {
  shape?: 'ring' | 'tile';
  /** Fills the ring with the state's colour and draws the icon in the card colour. */
  filled?: boolean;
  /** Colours per state; an omitted state takes theme colours. */
  tones?: Partial<Record<StepTrackState, StepTone>>;
}

type Theme = ReturnType<typeof useUi>['theme'];

function toneOf(theme: Theme, state: StepTrackState, look: StepTrackIconLook): StepTone {
  const primary = theme.palette.primary['500'];
  const own = look.tones?.[state];
  if (own !== undefined) return own;
  if (state === StepTrackState.Done) return { ring: primary, mark: theme.semantic.success?.['500'] ?? primary };
  if (state === StepTrackState.Failed) return { ring: theme.semantic.error['500'], mark: theme.semantic.error['500'] };
  return { ring: primary, mark: state === StepTrackState.Current ? primary : theme.colors.textSecondary };
}

const StepRing = ({ step, look, testID }: { step: StepTrackStep; look: StepTrackIconLook; testID: string }): React.ReactElement => {
  const { theme } = useUi();
  const tone = toneOf(theme, step.state, look);
  const onFill = theme.colors.surface;
  const tile = look.shape === 'tile';
  const fill = look.filled === true ? { backgroundColor: tone.ring } : { borderColor: tone.ring, borderWidth: step.state === StepTrackState.Failed ? 2.5 : 1.5 };
  const chipEdge = look.filled === true ? { borderColor: onFill, borderWidth: CHIP_EDGE, bottom: -7, height: CHIP + CHIP_EDGE * 2, right: -9, width: CHIP + CHIP_EDGE * 2 } : null;
  const chipSize = CHIP + (chipEdge === null ? 0 : CHIP_EDGE * 2);
  return (
    <View aria-hidden style={[styles.ring, fill, { borderRadius: tile ? TILE_RADIUS : RING / 2 }]} testID={`${testID}-ring`}>
      {step.icon?.(look.filled === true ? onFill : tone.ring)}
      <View style={[styles.chip, { backgroundColor: tone.mark, borderRadius: tile ? CHIP_TILE_RADIUS : chipSize / 2 }, chipEdge]} testID={`${testID}-mark`}>
        {step.markIcon === undefined ? <Text style={[styles.chipText, { color: onFill }]}>{STEP_MARK[step.state]}</Text> : step.markIcon(onFill)}
      </View>
    </View>
  );
};

/** One step of the icon look: ring, name, an optional detail line and the spoken state. */
export const StepTrackIconItem = ({ step, look, testID, current }: { step: StepTrackStep; look: StepTrackIconLook; testID: string; current: object }): React.ReactElement => {
  const { colors } = useUi().theme;
  return (
    <View role="listitem" style={styles.item} testID={testID} {...current}>
      <StepRing look={look} step={step} testID={testID} />
      <View style={styles.words}>
        <Text style={[styles.label, { color: colors.text }]}>{step.label}</Text>
        {step.detail === undefined ? null : <Text style={[styles.detail, { color: colors.textSecondary }]} testID={`${testID}-detail`}>{step.detail}</Text>}
        <Text style={styles.spoken}>{`, ${step.stateText}`}</Text>
      </View>
    </View>
  );
};

export const stepTrackIconRow = styles.row;
