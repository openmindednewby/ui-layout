import React, { useState } from 'react';
import { View } from 'react-native';

import { ModalDropdown } from '../ModalDropdown/ModalDropdown';

const GAP = 8;
const OPTIONS = [
  { label: 'showcase.dropdownCompact.open', value: 'open' },
  { label: 'showcase.dropdownCompact.closed', value: 'closed' },
];

/** Showcase story: plain and caret ModalDropdown triggers at the compact control height on desktop, the touch target on a phone. */
export const ModalDropdownCompactShowcase = (): React.ReactElement => {
  const [status, setStatus] = useState('open');
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP }}>
      <ModalDropdown
        accessibilityHint="showcase.dropdownCompact.hint"
        accessibilityLabel="showcase.dropdownCompact.plain"
        options={OPTIONS}
        testID="showcase-dropdown-compact-plain"
        value={status}
        onChange={setStatus}
      />
      <ModalDropdown
        showCaret
        accessibilityHint="showcase.dropdownCompact.hint"
        accessibilityLabel="showcase.dropdownCompact.caret"
        options={OPTIONS}
        testID="showcase-dropdown-compact-caret"
        value={status}
        onChange={setStatus}
      />
    </View>
  );
};
