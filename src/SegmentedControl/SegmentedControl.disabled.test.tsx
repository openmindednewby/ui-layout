import { fireEvent, render, screen } from '@testing-library/react';

import { SegmentedControl } from './SegmentedControl';

const OPTIONS = [
  { label: 'Normal', value: 'normal', testID: 'seg-normal' },
  { label: 'Fail', value: 'fail', testID: 'seg-fail' },
] as const;

function renderDisabled(): jest.Mock {
  const onChange = jest.fn();
  render(<SegmentedControl disabled accessibilityLabel="Force result" options={OPTIONS} testID="seg" value="normal" onChange={onChange} />);
  return onChange;
}

describe('SegmentedControl disabled', () => {
  it('with disabled, a press on another segment does not call onChange', () => {
    const onChange = renderDisabled();

    fireEvent.click(screen.getByTestId('seg-fail'));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('with disabled, announces every segment as disabled', () => {
    renderDisabled();

    const states = ['seg-normal', 'seg-fail'].map((id) => screen.getByTestId(id).getAttribute('aria-disabled'));

    expect(states).toEqual(['true', 'true']);
  });

  it('with disabled, Enter on a segment changes nothing', () => {
    const onChange = renderDisabled();

    fireEvent.keyDown(screen.getByTestId('seg-fail'), { key: 'Enter' });

    expect(onChange).not.toHaveBeenCalled();
  });
});
