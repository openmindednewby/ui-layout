import { MIN_TARGET_PX } from "../constants";

import { pressTargetStyle } from "./pressTarget";

describe("pressTargetStyle", () => {
  it("with a 13px font and no line height, pads the line box to the 44px target", () => {
    const fontSize = 13;

    const style = pressTargetStyle(fontSize);

    expect(17 + 2 * Number(style.paddingVertical)).toBe(MIN_TARGET_PX);
  });

  it("with a 13px font, offsets the padding with an equal negative margin so layout is unchanged", () => {
    const fontSize = 13;

    const style = pressTargetStyle(fontSize);

    expect(style.marginVertical).toBe(-Number(style.paddingVertical));
  });

  it("with an explicit 20px line height, pads by half the remaining 24px", () => {
    const lineHeight = 20;

    const style = pressTargetStyle(13, lineHeight);

    expect(style.paddingVertical).toBe(12);
  });

  it("with a line already taller than the target, adds no padding", () => {
    const lineHeight = 60;

    const style = pressTargetStyle(40, lineHeight);

    expect(style.paddingVertical).toBe(0);
  });

  it("with any font, floors the box at the target on both axes", () => {
    const fontSize = 13;

    const style = pressTargetStyle(fontSize);

    expect([style.minHeight, style.minWidth]).toEqual([MIN_TARGET_PX, MIN_TARGET_PX]);
  });
});
