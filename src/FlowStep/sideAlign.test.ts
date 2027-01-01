import { sideAlignStyle } from './sideAlign';

describe('sideAlignStyle', () => {
  it('with actions wrapped taller than the text column, lines the text up with the first action line', () => {
    const actionsHeight = 72;
    const mainHeight = 48;

    const style = sideAlignStyle(actionsHeight, mainHeight);

    expect(style).toEqual({ alignSelf: 'baseline' });
  });

  it('with one line of actions as tall as the text column, keeps the row centred', () => {
    const actionsHeight = 32;
    const mainHeight = 32;

    const style = sideAlignStyle(actionsHeight, mainHeight);

    expect(style).toBeNull();
  });

  it('with a text column taller than the actions, keeps the actions centred', () => {
    const actionsHeight = 32;
    const mainHeight = 60;

    const style = sideAlignStyle(actionsHeight, mainHeight);

    expect(style).toBeNull();
  });

  it('with less than a pixel of difference, keeps the row centred', () => {
    const actionsHeight = 32.5;
    const mainHeight = 32;

    const style = sideAlignStyle(actionsHeight, mainHeight);

    expect(style).toBeNull();
  });
});
