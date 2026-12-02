import { EllipsisAt } from './EllipsisAt';
import { fitToBudget } from './truncate';

const TITLE = 'OpenAI to offer its models to essential services';
const BUDGET = 20;

describe('fitToBudget', () => {
  it('with the cut at the end, keeps the start of a title whole for the line ellipsis', () => {
    const shown = fitToBudget(TITLE, BUDGET, EllipsisAt.End);

    expect(shown).toBe(TITLE);
  });

  it('with the default middle cut, keeps both ends of a long value inside the budget', () => {
    const shown = fitToBudget(TITLE, BUDGET, EllipsisAt.Middle);

    expect({ length: shown.length, start: shown.startsWith('OpenAI'), end: shown.endsWith('services') }).toEqual({ length: BUDGET, start: true, end: true });
  });

  it('while the width is unmeasured, shows the whole value', () => {
    const shown = fitToBudget(TITLE, 0, EllipsisAt.Middle);

    expect(shown).toBe(TITLE);
  });
});
