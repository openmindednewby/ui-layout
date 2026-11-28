interface Matchable {
  matches: (selector: string) => boolean;
}

function isMatchable(node: unknown): node is Matchable {
  return typeof node === 'object' && node !== null && 'matches' in node && typeof node.matches === 'function';
}

/** True when the focused web node matches `:focus-visible`, so a pointer click shows no ring and a keyboard focus does. */
export function isFocusVisible(node: unknown): boolean {
  return isMatchable(node) && node.matches(':focus-visible');
}
