'use client';

import * as React from 'react';

type FocusHandlers = {
    onOpenAutoFocus?: (event: Event) => void;
    onCloseAutoFocus?: (event: Event) => void;
};

/**
 * Focus handlers for Radix dialog content that gives focus back to whatever held it when the
 * content opened. Radix alone only returns focus to its own `Trigger`, so a dialog opened from
 * state (a menu row, a table action) would otherwise leave focus on the page body. The caller's
 * handlers run first; a `preventDefault()` in `onCloseAutoFocus` keeps focus where it put it.
 *
 * @example <DialogPrimitive.Content {...props} {...useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus })} />
 */
export function useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus }: FocusHandlers = {}) {
    const opener = React.useRef<HTMLElement | null>(null);

    return {
        onOpenAutoFocus: (event: Event) => {
            // Radix fires this before it moves focus, so the opener still holds it.
            const active = document.activeElement;
            opener.current = active instanceof HTMLElement && active !== document.body ? active : null;
            onOpenAutoFocus?.(event);
        },
        onCloseAutoFocus: (event: Event) => {
            onCloseAutoFocus?.(event);
            const target = opener.current;
            opener.current = null;
            if (event.defaultPrevented || !target?.isConnected) return;
            event.preventDefault();
            target.focus({ preventScroll: true });
        },
    };
}
