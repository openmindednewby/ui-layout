import { type RefObject, useLayoutEffect, useState } from "react";

import { Platform } from "react-native";

const FIT_TOLERANCE_PX = 1;
const MIN_BUDGET = 1;
const NO_CAP = Number.POSITIVE_INFINITY;

/** The character budget that brings `scrollWidth` back inside `clientWidth`; `budget` when it already fits. */
export function fitBudget(budget: number, scrollWidth: number, clientWidth: number): number {
  if (clientWidth <= 0 || scrollWidth <= clientWidth + FIT_TOLERANCE_PX) return budget;
  return Math.max(MIN_BUDGET, Math.floor((budget * clientWidth) / scrollWidth) - 1);
}

interface FitBudgetInput {
  hostRef: RefObject<unknown>;
  estimate: number;
  resetKey: string;
}

interface Cap {
  key: string;
  value: number;
}

/** Caps the estimated budget on web until the rendered line no longer overflows its box. */
export function useFitBudget({ hostRef, estimate, resetKey }: FitBudgetInput): number {
  const [cap, setCap] = useState<Cap>({ key: resetKey, value: NO_CAP });
  const capValue = cap.key === resetKey ? cap.value : NO_CAP;
  const budget = Math.min(estimate, capValue);

  useLayoutEffect(() => {
    const node = hostRef.current as HTMLElement | null;
    if (Platform.OS !== "web" || node === null || budget <= MIN_BUDGET) return;
    const next = fitBudget(budget, node.scrollWidth, node.clientWidth);
    if (next < budget) setCap({ key: resetKey, value: next });
  }, [hostRef, budget, resetKey]);

  return budget;
}
