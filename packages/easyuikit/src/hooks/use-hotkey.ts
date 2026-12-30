'use client';

import * as React from 'react';

/**
 * Runs `handler` when a shortcut such as `"mod+k"` is pressed anywhere on the page. `mod` is ⌘
 * on Apple devices and Ctrl elsewhere (either is accepted). Held-down repeats are ignored and the
 * browser's own action is prevented.
 *
 * @param shortcut - Modifiers (`mod`, `shift`, `alt`) and one key, joined by `+`.
 * @param enabled - Turn it off without unmounting. Defaults to `true`.
 */
export function useHotkey(shortcut: string, handler: (event: KeyboardEvent) => void, enabled = true) {
    const handlerRef = React.useRef(handler);
    React.useEffect(() => {
        handlerRef.current = handler;
    });

    React.useEffect(() => {
        if (!enabled) return;
        const parts = shortcut.toLowerCase().split('+');
        const key = parts[parts.length - 1];
        const mod = parts.includes('mod');
        const shift = parts.includes('shift');
        const alt = parts.includes('alt');

        function onKeyDown(event: KeyboardEvent) {
            if (event.repeat || event.key.toLowerCase() !== key) return;
            if (mod !== (event.metaKey || event.ctrlKey)) return;
            if (shift !== event.shiftKey || alt !== event.altKey) return;
            event.preventDefault();
            handlerRef.current(event);
        }

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [shortcut, enabled]);
}
