/** Makes every element refuse focus until `reveal`, as a browser does while a dialog is still display:none on open. */
export function hideDialogsAtOpen(): { reveal: () => void } {
  const realFocus = HTMLElement.prototype.focus;
  let hidden = true;
  jest.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function focusWhenShown(this: HTMLElement, options?: FocusOptions) {
    if (!hidden) realFocus.call(this, options);
  });
  return {
    reveal: () => {
      hidden = false;
    },
  };
}
