import { fireEvent, render, screen } from "@testing-library/react";

import { TruncatedText } from "./TruncatedText";

const FULL = "https://example.com/a/very/long/path/that/gets/cut";

function renderLine(onPress?: () => void): HTMLElement {
  const { container } = render(
    <TruncatedText
      accessibilityHint="hint"
      accessibilityLabel="label"
      testID="line"
      value={FULL}
      onPress={onPress}
    />,
  );
  return container;
}

describe("TruncatedText tip", () => {
  it("with no interaction, shows no tip", () => {
    renderLine();

    const tip = screen.queryByRole("tooltip");

    expect(tip).toBeNull();
  });

  it("with the pointer over the line, shows the shared tip with the full value", () => {
    renderLine();

    fireEvent.pointerEnter(screen.getByTestId("line-tip"));

    expect(screen.getByRole("tooltip").textContent).toContain(FULL);
  });

  it("with keyboard focus on the line, shows the shared tip with the full value", () => {
    renderLine(jest.fn());

    fireEvent.focus(screen.getByTestId("line"));

    expect(screen.getByRole("tooltip").textContent).toContain(FULL);
  });

  it("on web, leaves no native title attribute anywhere", () => {
    const container = renderLine();

    const titled = container.querySelector("[title]");

    expect(titled).toBeNull();
  });
});
