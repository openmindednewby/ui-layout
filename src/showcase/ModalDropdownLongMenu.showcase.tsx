import React, { useState } from 'react';

import { DropdownVariant } from '../ModalDropdown/DropdownVariant';
import { ModalDropdown } from '../ModalDropdown/ModalDropdown';

const OPTION_COUNT = 40;
const OPTIONS = Array.from({ length: OPTION_COUNT }, (_, index) => ({
  label: `showcase.dropdownLongMenu.option${index + 1}`,
  value: index + 1,
}));

/** Showcase story: a menu longer than the window grows to the room left and hints that more rows follow. */
export const ModalDropdownLongMenuShowcase = (): React.ReactElement => {
  const [value, setValue] = useState(1);
  return (
    <ModalDropdown
      accessibilityHint="showcase.dropdownLongMenu.hint"
      accessibilityLabel="showcase.dropdownLongMenu.label"
      options={OPTIONS}
      testID="showcase-dropdown-long-menu"
      value={value}
      variant={DropdownVariant.Menu}
      onChange={setValue}
    />
  );
};
