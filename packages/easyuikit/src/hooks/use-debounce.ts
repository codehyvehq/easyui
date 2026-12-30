'use client';

import * as React from 'react';

/**
 * The value, held back until it has stopped changing for `delay` ms.
 *
 * @param value - The changing value.
 * @param delay - Quiet period in ms. `0` returns the value as is.
 * @returns The settled value.
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [settled, setSettled] = React.useState(value);

    React.useEffect(() => {
        if (delay <= 0) {
            setSettled(value);
            return;
        }
        const timer = window.setTimeout(() => setSettled(value), delay);
        return () => window.clearTimeout(timer);
    }, [value, delay]);

    return delay <= 0 ? value : settled;
}

/**
 * A stable function that calls `callback` once calls have stopped for `delay` ms. The returned
 * function has `cancel()` and `flush()` for Escape-to-clear and submit-now cases.
 *
 * @param callback - The function to debounce. The latest one is always used.
 * @param delay - Quiet period in ms. `0` calls through immediately.
 */
export function useDebouncedCallback<Args extends Array<unknown>>(callback: (...args: Args) => void, delay: number) {
    const callbackRef = React.useRef(callback);
    callbackRef.current = callback;
    const timerRef = React.useRef<number | undefined>(undefined);
    const pendingRef = React.useRef<Args | null>(null);

    const debounced = React.useMemo(() => {
        const fn = (...args: Args) => {
            if (delay <= 0) {
                callbackRef.current(...args);
                return;
            }
            pendingRef.current = args;
            window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => {
                pendingRef.current = null;
                callbackRef.current(...args);
            }, delay);
        };
        fn.cancel = () => {
            window.clearTimeout(timerRef.current);
            pendingRef.current = null;
        };
        fn.flush = () => {
            window.clearTimeout(timerRef.current);
            const args = pendingRef.current;
            pendingRef.current = null;
            if (args) callbackRef.current(...args);
        };
        return fn;
    }, [delay]);

    React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

    return debounced;
}
