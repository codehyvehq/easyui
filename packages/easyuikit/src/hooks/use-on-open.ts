'use client';

import * as React from 'react';

/**
 * Calls `onOpen` each time `open` turns true, during the render that opens it, so a form can
 * reset before its first frame shows. Nothing runs on close.
 *
 * @example useOnOpen(open, () => form.reset(emptyValues));
 */
export function useOnOpen(open: boolean, onOpen: () => void) {
    const [wasOpen, setWasOpen] = React.useState(open);
    if (open !== wasOpen) {
        setWasOpen(open);
        if (open) onOpen();
    }
}
