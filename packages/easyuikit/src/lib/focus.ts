const TABBABLE =
    'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

/**
 * Moves focus to the first tabbable element in `container` that is not inside `skip`, or to the
 * container itself. Dialogs use it on open so focus lands in the body or footer instead of the
 * header's close button, whose tooltip would otherwise pop up.
 */
export function focusFirstTabbable(container: HTMLElement, skip?: string) {
    const candidates = container.querySelectorAll<HTMLElement>(TABBABLE);
    for (const element of candidates) {
        if (skip && element.closest(skip)) continue;
        if (element.matches(':disabled') || element.closest("[aria-hidden='true'], [inert]")) continue;
        if (element.getClientRects().length === 0) continue;
        element.focus({ preventScroll: true });
        return;
    }
    container.focus({ preventScroll: true });
}

/**
 * An `onOpenAutoFocus` handler for Radix dialog content: calls the caller's handler, then, unless
 * it prevented the default, focuses the first tabbable element outside `skip`.
 */
export function handleDialogAutoFocus(event: Event, handler: ((event: Event) => void) | undefined, skip: string) {
    handler?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    focusFirstTabbable(event.target as HTMLElement, skip);
}

/**
 * An `onInteractOutside` handler for Radix dialog content: calls the caller's handler, and keeps the
 * dialog open when a toast is pressed, which lies above it.
 */
export function ignoreToasts<E extends Event>(handler?: (event: E) => void) {
    return (event: E) => {
        handler?.(event);
        const pressed = (event as Event & { detail?: { originalEvent?: Event } }).detail?.originalEvent?.target;
        if (pressed instanceof Element && pressed.closest('[data-slot=toaster]')) event.preventDefault();
    };
}

/** For a link inside a card or a row: its press area and focus ring cover all of it. */
export const coverLink = 'outline-none after:absolute after:inset-0 focus-visible:after:shadow-focus-inset';
