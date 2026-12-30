import { applyTheme, isDark, parseTheme, type Theme } from '@codehyve/easyui';
import { useSyncExternalStore } from 'react';

const KEY = 'theme';
const listeners = new Set<() => void>();

const readTheme = (): Theme => parseTheme(localStorage.getItem(KEY) ?? 'system');

export function startTheme() {
    applyTheme(readTheme());
}

export function setTheme(theme: Theme) {
    localStorage.setItem(KEY, theme);
    applyTheme(theme);
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    const device = matchMedia('(prefers-color-scheme: dark)');
    listeners.add(listener);
    device.addEventListener('change', listener);
    return () => {
        listeners.delete(listener);
        device.removeEventListener('change', listener);
    };
}

/** What the reader chose, and whether the page is dark right now. */
export function useTheme() {
    const theme = useSyncExternalStore(subscribe, readTheme);
    const dark = useSyncExternalStore(subscribe, () => isDark(readTheme()));
    return { theme, dark };
}
