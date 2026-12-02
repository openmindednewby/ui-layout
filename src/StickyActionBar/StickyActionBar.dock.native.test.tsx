import React from 'react';

import { StyleSheet, Text, View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { StickyActionBar } from './StickyActionBar';
import { StickyActionBarDock } from './StickyActionBarDock';

const WIDE = 0;
const INSET = 34;

describe('StickyActionBar dock', () => {
  it('on native with dock Always, pads the docked bar by the safe-area inset', () => {
    let tree: TestRenderer.ReactTestRenderer | undefined;

    act(() => {
      tree = TestRenderer.create(<StickyActionBar accessibilityLabel="Bulk actions" bottomInset={INSET} breakpoint={WIDE} dock={StickyActionBarDock.Always} testID="bar"><Text>Close</Text></StickyActionBar>);
    });

    const bar = tree?.root.findAll((node) => node.type === View && node.props.testID === 'bar')[0];
    expect(StyleSheet.flatten(bar?.props.style).paddingBottom).toBe(46);
  });
});
