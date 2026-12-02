import { render, screen } from "@testing-library/react";

import { Tabs } from "./Tabs";

jest.mock("./edgeFade", () => ({
  ...jest.requireActual("./edgeFade"),
  useEdgeFade: () => ({
    visible: true,
    metrics: { contentWidth: 600, viewportWidth: 360, offset: 0 },
    onLayout: jest.fn(),
    onContentSizeChange: jest.fn(),
    onScroll: jest.fn(),
  }),
}));

const tabs = ["all", "new", "review", "escalated", "approved", "denied"].map((key) => ({ key, label: key }));

describe("Tabs", () => {
  it("with the wide strip wider than its box, shows the end-edge scroll cue", () => {
    const collapseBelow = 0;

    render(<Tabs accessibilityLabel="queues" activeKey="all" collapseBelow={collapseBelow} idPrefix="q" tabs={tabs} onChange={jest.fn()} />);

    expect(screen.getByTestId("q-strip-fade")).toBeTruthy();
  });
});
