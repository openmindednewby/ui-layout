function isRendered(element: HTMLElement): boolean {
  for (let node: HTMLElement | null = element; node !== null; node = node.parentElement) {
    if (getComputedStyle(node).display === 'none') return false;
  }
  return true;
}

/** The rendered element with this id; skips copies on screens the router keeps mounted but hidden. */
export function findSectionAnchor(anchorId: string): HTMLElement | null {
  const copies = Array.from(document.querySelectorAll<HTMLElement>(`[id=${JSON.stringify(anchorId)}]`));
  return copies.find(isRendered) ?? null;
}
