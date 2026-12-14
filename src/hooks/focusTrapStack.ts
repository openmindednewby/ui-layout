export interface OpenTrapEntry {
  node: HTMLElement;
  focusInitial: () => void;
}

const openTraps: OpenTrapEntry[] = [];

function hostOf(node: HTMLElement): HTMLElement {
  let host = node;
  while (host.parentElement !== null && host.parentElement !== document.body) host = host.parentElement;
  return host;
}

function topTrap(): OpenTrapEntry | undefined {
  return openTraps[openTraps.length - 1];
}

function onDocumentFocusIn(event: FocusEvent): void {
  const top = topTrap();
  const target = event.target;
  if (top === undefined || !(target instanceof Node)) return;
  if (top.node.contains(target) || !hostOf(top.node).contains(target)) return;
  top.focusInitial();
}

/** Registers an open trap; focus landing on its backdrop or focus brackets goes to its initial control. */
export function pushOpenTrap(entry: OpenTrapEntry): void {
  if (openTraps.length === 0) document.addEventListener('focusin', onDocumentFocusIn);
  openTraps.push(entry);
}

/** Unregisters a closing trap; returns true when it handed focus to a newer open trap instead of the opener. */
export function popOpenTrap(entry: OpenTrapEntry): boolean {
  const index = openTraps.indexOf(entry);
  if (index === -1) return false;
  const newer = index < openTraps.length - 1;
  openTraps.splice(index, 1);
  if (openTraps.length === 0) document.removeEventListener('focusin', onDocumentFocusIn);
  if (!newer) return false;
  topTrap()?.focusInitial();
  return true;
}
