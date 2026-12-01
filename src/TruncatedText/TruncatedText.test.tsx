import { render, screen } from "@testing-library/react";

import { TruncatedText } from "./TruncatedText";

const renderLine = (onPress?: () => void): HTMLElement => {
  render(
    <TruncatedText
      accessibilityHint="hint"
      accessibilityLabel="label"
      testID="line"
      value="https://example.com/a/long/path"
      onPress={onPress}
    />,
  );
  return screen.getByTestId("line");
};

describe("TruncatedText", () => {
  it("with onPress, gives the line a 44px minimum hit box", () => {
    const onPress = jest.fn();

    const line = renderLine(onPress);

    const box = window.getComputedStyle(line);
    expect(box.minHeight).toBe("44px");
    expect(box.minWidth).toBe("44px");
  });

  it("without onPress or href, keeps the plain text box", () => {
    const onPress = undefined;

    const line = renderLine(onPress);

    expect(window.getComputedStyle(line).minHeight).not.toBe("44px");
  });
});
