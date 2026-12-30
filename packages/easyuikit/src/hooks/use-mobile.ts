'use client';

import { useSyncExternalStore } from 'react';

/** Viewport width in px at and above which the layout is not mobile (Tailwind's `md`). */
export const MOBILE_BREAKPOINT = 768;

const QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(QUERY);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
}

function getSnapshot() {
    return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
    return false;
}

/**
 * Whether the viewport is narrower than {@link MOBILE_BREAKPOINT}. Updates on resize;
 * `false` during server rendering.
 */
export function useIsMobile() {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
