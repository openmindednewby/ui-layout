import { mixHex } from './mixHex';

describe('mixHex', () => {
  it('with a share of 0.5 between black and white, returns the middle grey', () => {
    const share = 0.5;

    const mixed = mixHex('#ffffff', '#000000', share);

    expect(mixed).toBe('#808080');
  });

  it('with a short hex colour, expands it before mixing', () => {
    const share = 1;

    const mixed = mixHex('#f00', '#ffffff', share);

    expect(mixed).toBe('#ff0000');
  });
});
