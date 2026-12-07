// Pointer Events maps the main mouse button, touch contact and pen tip to 0.
// https://www.w3.org/TR/pointerevents/#the-button-property
export function isUiPickerPointerIntent(event: PointerEvent) {
  return !event.defaultPrevented && event.isPrimary && event.button === 0
}

/** Native selects do not expose a popup lifecycle. */
export function isUiPickerKeyIntent(event: KeyboardEvent) {
  return (
    !event.defaultPrevented &&
    !event.repeat &&
    !event.isComposing &&
    (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'F4'].includes(
      event.key,
    ) ||
      (event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey))
  )
}
