'use client';

import * as React from 'react';

type SetStateFn<T> = (next: T | ((prev: T) => T)) => void;

/**
 * State that a parent may control. Pass `value` to control it, or leave it out and the hook keeps
 * its own copy starting at `defaultValue`. `onChange` fires on every change either way.
 *
 * @returns The current value and a setter that accepts a value or an updater.
 */
export function useControllableState<T>({
    value,
    defaultValue,
    onChange,
}: {
    value?: T;
    defaultValue: T;
    onChange?: (value: T) => void;
}): [T, SetStateFn<T>] {
    const [inner, setInner] = React.useState<T>(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? (value as T) : inner;

    const currentRef = React.useRef(current);
    currentRef.current = current;
    const onChangeRef = React.useRef(onChange);
    onChangeRef.current = onChange;

    const setValue = React.useCallback<SetStateFn<T>>(
        (next) => {
            const resolved = typeof next === 'function' ? (next as (prev: T) => T)(currentRef.current) : next;
            if (Object.is(resolved, currentRef.current)) return;
            currentRef.current = resolved;
            if (!controlled) setInner(resolved);
            onChangeRef.current?.(resolved);
        },
        [controlled],
    );

    return [current, setValue];
}
