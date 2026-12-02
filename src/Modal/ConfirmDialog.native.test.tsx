import React from 'react';

import { Text, View } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';

import { ConfirmDialog } from './ConfirmDialog';

jest.mock('@dloizides/ui-icons', () => ({ SvgIcon: () => null }));

jest.mock('@dloizides/ui-buttons', () => {
  const ReactModule = require('react') as typeof import('react');
  const { Text: StubText } = require('react-native') as typeof import('react-native');
  const Button = ({ label, testID }: { label: string; testID: string }) => ReactModule.createElement(StubText, { testID }, label);
  return { Button, IconButton: () => null };
});

jest.mock('@dloizides/ui-motion', () => ({ useEnterExit: () => ({ mounted: true, style: {} }) }));

jest.mock('react-native/Libraries/Modal/Modal', () => {
  const ModalStub = ({ children }: { children: unknown }) => children;
  return { __esModule: true, default: ModalStub };
});

describe('ConfirmDialog children slot', () => {
  it('on native with children, renders them inside the slot view', () => {
    let tree: TestRenderer.ReactTestRenderer | undefined;

    act(() => {
      tree = TestRenderer.create(
        <ConfirmDialog message="Move on?" testID="bulk" title="Close cases?" visible onCancel={jest.fn()} onConfirm={jest.fn()}>
          <Text testID="reason-field">Reason</Text>
        </ConfirmDialog>,
      );
    });

    const slot = tree?.root.findAll((node) => node.type === View && node.props.testID === 'bulk-slot')[0];
    expect(slot?.findAll((node) => node.props.testID === 'reason-field').length).toBeGreaterThan(0);
  });
});
