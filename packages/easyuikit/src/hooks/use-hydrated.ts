'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Whether what only a browser knows may be drawn: `false` on a server and while React takes over
 * the server's HTML, `true` right after. An app without a server gets `true` from the first render.
 */
export function useHydrated(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
}
