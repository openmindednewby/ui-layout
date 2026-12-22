import React from 'react';

import Svg, { Circle, Path } from 'react-native-svg';

import { CapsuleTone } from './CapsuleTone';

const ICON_BOX = 10;
const VIEW_BOX = '0 0 10 10';
const MID = 5;
const STROKE = 1.8;
const FACE_STROKE = 1.5;
const HAND_STROKE = 1.3;
const FACE_RADIUS = 3.6;
const DOT_RADIUS = 3.4;
const NO_FILL = 'none';
const TICK_PATH = 'M2 5.2 4.2 7.4 8 3';
const CROSS_PATH = 'M2.6 2.6 7.4 7.4M7.4 2.6 2.6 7.4';
const HANDS_PATH = 'M5 3v2.2l1.3.9';

/** Props of the 10x10 tone icon drawn before a capsule label. */
export interface CapsuleIconProps {
  tone: CapsuleTone;
  selected: boolean;
  color: string;
  testID: string;
}

function shapeOf(tone: CapsuleTone, color: string): React.ReactElement | null {
  if (tone === CapsuleTone.Good) return <Path d={TICK_PATH} fill={NO_FILL} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={STROKE} />;
  if (tone === CapsuleTone.Bad) return <Path d={CROSS_PATH} stroke={color} strokeLinecap="round" strokeWidth={STROKE} />;
  if (tone === CapsuleTone.Info) return <Circle cx={MID} cy={MID} fill={color} r={DOT_RADIUS} />;
  if (tone !== CapsuleTone.Warn) return null;
  return (
    <>
      <Circle cx={MID} cy={MID} fill={NO_FILL} r={FACE_RADIUS} stroke={color} strokeWidth={FACE_STROKE} />
      <Path d={HANDS_PATH} fill={NO_FILL} stroke={color} strokeLinecap="round" strokeWidth={HAND_STROKE} />
    </>
  );
}

/** The drawn tone icon: tick, cross, clock or a filled dot; selected always shows the tick; neutral draws nothing. */
export const CapsuleIcon = ({ tone, selected, color, testID }: CapsuleIconProps): React.ReactElement | null => {
  const shape = shapeOf(selected ? CapsuleTone.Good : tone, color);
  if (shape === null) return null;
  return <Svg accessible={false} height={ICON_BOX} testID={testID} viewBox={VIEW_BOX} width={ICON_BOX}>{shape}</Svg>;
};
