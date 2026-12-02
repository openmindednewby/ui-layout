import { fitBudget } from "./fitBudget";

describe("fitBudget", () => {
  it("with a line that fits its box, keeps the budget", () => {
    const budget = 40;

    const next = fitBudget(budget, 200, 200);

    expect(next).toBe(budget);
  });

  it("with a line 25% wider than its box, shrinks the budget below the box ratio", () => {
    const budget = 40;

    const next = fitBudget(budget, 250, 200);

    expect(next).toBe(31);
  });

  it("with a box not laid out yet, keeps the budget", () => {
    const budget = 40;

    const next = fitBudget(budget, 250, 0);

    expect(next).toBe(budget);
  });

  it("with a tiny box, never goes below one character", () => {
    const budget = 3;

    const next = fitBudget(budget, 900, 10);

    expect(next).toBe(1);
  });
});
