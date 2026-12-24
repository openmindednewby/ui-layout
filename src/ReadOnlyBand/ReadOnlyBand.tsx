import React from 'react';

import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { useUi } from '@dloizides/ui-feedback';

import { Text } from '../theme/Text';

export interface LockedAction {
  key: string;
  label: string;
  testID: string;
}

export interface ReadOnlyBandProps {
  title: string;
  reason: string;
  lockedActions: readonly LockedAction[];
  lockedLabel: string;
  lockedHint: string;
  testID?: string;
}

const NOOP = (): void => undefined;

const styles = StyleSheet.create({
  band: { borderRadius: 8, gap: 2, paddingHorizontal: 12, paddingVertical: 10 },
  locked: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reason: { fontSize: 13 },
  stack: { gap: 8 },
  title: { fontSize: 15, fontWeight: '700' },
});

/** A dark read-only title band, then the actions the viewer may not take shown disabled in one row. */
export const ReadOnlyBand = ({ title, reason, lockedActions, lockedLabel, lockedHint, testID }: ReadOnlyBandProps): React.ReactElement => {
  const { colors } = useUi().theme;
  const ink = { color: colors.background };
  return (
    <View style={styles.stack}>
      <View accessibilityRole="header" style={[styles.band, { backgroundColor: colors.text }]} testID={testID}>
        <Text style={[styles.title, ink]}>{title}</Text>
        <Text style={[styles.reason, ink]}>{reason}</Text>
      </View>
      {lockedActions.length === 0 ? null : (
        <View accessibilityLabel={lockedLabel} style={styles.locked} testID={testID === undefined ? undefined : `${testID}-locked`}>
          {lockedActions.map((action) => (
            <Button key={action.key} disabled accessibilityHint={lockedHint} accessibilityLabel={action.label} label={action.label} testID={action.testID} onPress={NOOP} />
          ))}
        </View>
      )}
    </View>
  );
};
