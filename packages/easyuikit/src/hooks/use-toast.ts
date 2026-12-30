'use client';

import * as React from 'react';
import type { ReactNode } from 'react';

/** The look of a toast. Status is carried by the glyph; the surface stays neutral. */
type ToastTone = 'default' | 'success' | 'error' | 'warning' | 'info' | 'copied' | 'processing';

type ToastAction = {
    label: string;
    onClick: () => void;
};

type ToastOptions = {
    /** Reuse an id to update a toast in place, e.g. turn a `loading` toast into a `success`. */
    id?: string;
    /** A second line. Keep the title short and put detail here, if anywhere. */
    description?: ReactNode;
    /** Milliseconds before it closes. `Infinity` keeps it until dismissed. */
    duration?: number;
    /** One button, e.g. "Undo". Pressing it also dismisses the toast. */
    action?: ToastAction;
    /** Called once the toast has been dismissed, by any route. */
    onDismiss?: () => void;
};

type ToastItem = {
    id: string;
    title: ReactNode;
    tone: ToastTone;
    description?: ReactNode;
    duration: number;
    action?: ToastAction;
    onDismiss?: () => void;
    /** False while the exit animation runs. */
    open: boolean;
    /** Bumped on every update so the timer restarts. */
    version: number;
};

/** Default lifetimes. Errors stay a little longer; processing stays until it settles. */
const TOAST_DURATIONS: Record<ToastTone, number> = {
    default: 4000,
    success: 4000,
    info: 5000,
    warning: 6000,
    error: 6000,
    copied: 2000,
    processing: Infinity,
};

/** How long a dismissed toast stays mounted for its exit, in ms (matches `--duration-exit`). */
const TOAST_EXIT_MS = 240;

/** Most toasts kept at once; older ones are dropped. */
const TOAST_LIMIT = 5;

let toasts: Array<ToastItem> = [];
let counter = 0;
const listeners = new Set<() => void>();
const removeTimers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
    for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function getSnapshot() {
    return toasts;
}

function upsert(tone: ToastTone, title: ReactNode, options: ToastOptions = {}) {
    const id = options.id ?? `toast-${++counter}`;
    const duration = options.duration ?? TOAST_DURATIONS[tone];
    const existing = toasts.find((t) => t.id === id);

    if (existing) {
        const pending = removeTimers.get(id);
        if (pending) {
            clearTimeout(pending);
            removeTimers.delete(id);
        }
        toasts = toasts.map((t) =>
            t.id === id
                ? {
                      ...t,
                      description: options.description,
                      action: options.action,
                      onDismiss: options.onDismiss ?? t.onDismiss,
                      title,
                      tone,
                      duration,
                      open: true,
                      version: t.version + 1,
                  }
                : t,
        );
    } else {
        const item: ToastItem = {
            id,
            title,
            tone,
            duration,
            description: options.description,
            action: options.action,
            onDismiss: options.onDismiss,
            open: true,
            version: 0,
        };
        toasts = [...toasts, item].slice(-TOAST_LIMIT);
    }
    emit();
    return id;
}

/**
 * Closes one toast, or every toast when called without an id. The toast animates out, then is
 * removed.
 *
 * @param id - The id `toast()` returned.
 */
function dismiss(id?: string) {
    const targets = toasts.filter((t) => t.open && (id === undefined || t.id === id));
    if (targets.length === 0) return;
    const ids = new Set(targets.map((t) => t.id));
    toasts = toasts.map((t) => (ids.has(t.id) ? { ...t, open: false } : t));
    emit();
    for (const target of targets) {
        target.onDismiss?.();
        removeTimers.set(
            target.id,
            setTimeout(() => {
                removeTimers.delete(target.id);
                toasts = toasts.filter((t) => t.id !== target.id);
                emit();
            }, TOAST_EXIT_MS),
        );
    }
}

type PromiseMessages<T> = {
    loading: ReactNode;
    success: ReactNode | ((data: T) => ReactNode);
    error: ReactNode | ((error: unknown) => ReactNode);
};

/**
 * Shows a toast. Write one short sentence in sentence case: the outcome, no "successfully", no
 * trailing period.
 *
 * ```ts
 * toast("Draft saved");
 * toast.success("Invoice sent");
 * const id = toast.loading("Exporting members");
 * toast.success("Export ready", { id });
 * toast.promise(save(), { loading: "Saving", success: "Saved", error: "Couldn't save" });
 * ```
 *
 * @returns The toast's id.
 */
const toast = Object.assign((title: ReactNode, options?: ToastOptions) => upsert('default', title, options), {
    /** Something succeeded. */
    success: (title: ReactNode, options?: ToastOptions) => upsert('success', title, options),
    /** Something failed. Front-load the failure; add the fix when there is one. */
    error: (title: ReactNode, options?: ToastOptions) => upsert('error', title, options),
    /** Something needs caution. */
    warning: (title: ReactNode, options?: ToastOptions) => upsert('warning', title, options),
    /** Something worth knowing. */
    info: (title: ReactNode, options?: ToastOptions) => upsert('info', title, options),
    /** A value was copied to the clipboard. */
    copied: (title: ReactNode = 'Copied to clipboard', options?: ToastOptions) => upsert('copied', title, options),
    /** Something is in progress. Stays until updated by id or dismissed. */
    loading: (title: ReactNode, options?: ToastOptions) => upsert('processing', title, options),
    /**
     * Tracks a promise: a processing toast that turns into success or error when it settles.
     *
     * @returns The original promise, so it can still be awaited.
     */
    promise: <T>(promise: Promise<T>, messages: PromiseMessages<T>, options?: ToastOptions) => {
        const id = upsert('processing', messages.loading, options);
        promise.then(
            (data) => {
                const title = typeof messages.success === 'function' ? messages.success(data) : messages.success;
                upsert('success', title, {
                    ...options,
                    id,
                    duration: options?.duration,
                });
            },
            (error: unknown) => {
                const title = typeof messages.error === 'function' ? messages.error(error) : messages.error;
                upsert('error', title, {
                    ...options,
                    id,
                    duration: options?.duration,
                });
            },
        );
        return promise;
    },
    dismiss,
});

/**
 * Subscribes to the toast queue. The `Toaster` uses it; most code only needs `toast()`.
 *
 * @returns The current toasts, oldest first, and `dismiss`.
 */
function useToast() {
    const items = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    return { toasts: items, toast, dismiss };
}

export { toast, useToast, TOAST_DURATIONS, TOAST_EXIT_MS };
export type { ToastTone, ToastOptions, ToastItem, ToastAction };
