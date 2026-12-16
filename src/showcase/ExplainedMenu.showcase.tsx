import React, { useState } from 'react';

import { View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';

import { ExplainedMenu } from '../ExplainedMenu/ExplainedMenu';

const GAP = 8;
const ITEMS = ['now', 'later'].map((key) => ({ key, label: `showcase.menu.${key}`, name: `showcase.menu.${key}Name`, text: `showcase.menu.${key}Text`, isOff: key === 'later', testID: `showcase-explained-menu-${key}` }));

/** Showcase story: a button that opens a menu with an explanation per entry, one of them off. */
export const ExplainedMenuShowcase = (): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const close = (): void => setOpen(false);
  return (
    <View style={{ gap: GAP }}>
      <Button accessibilityHint="showcase.menu.openHint" accessibilityLabel="showcase.menu.open" label="showcase.menu.open" testID="showcase-explained-menu-open" onPress={() => setOpen((shown) => !shown)} />
      {open ? <ExplainedMenu items={ITEMS} label="showcase.menu.label" testID="showcase-explained-menu" onClose={close} onPick={close} /> : null}
    </View>
  );
};
