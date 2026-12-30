'use client';

import * as React from 'react';

/**
 * Props for a menu's content (`DropdownMenuContent`) that stop a focus ring staying on its trigger
 * after the menu is closed with the pointer, while still returning focus for keyboard users.
 *
 * @example <DropdownMenuContent {...useMenuFocusFix()}>…</DropdownMenuContent>
 */
export function useMenuFocusFix() {
    const closedByPointer = React.useRef(false);

    return {
        onPointerDownCapture: () => {
            closedByPointer.current = true;
        },
        // The last input wins: a click on a submenu trigger then Escape is a keyboard close, and
        // focus goes back to the trigger.
        onKeyDownCapture: () => {
            closedByPointer.current = false;
        },
        onPointerDownOutside: () => {
            closedByPointer.current = true;
        },
        onCloseAutoFocus: (event: Event) => {
            if (!closedByPointer.current) return;
            closedByPointer.current = false;
            event.preventDefault();
        },
    };
}
