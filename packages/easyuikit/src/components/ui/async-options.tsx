'use client';

import * as React from 'react';

import { Button } from './button.js';
import { LoadMore } from './load-more.js';

/** The async props shared by Combobox and MultiSelect. */
type AsyncOptionsProps = {
    /** Loads the next page of options when the list is scrolled near its end. */
    onLoadMore?: () => void;
    /** More options exist on the server. */
    hasMore?: boolean;
    /** A next page is loading. */
    loadingMore?: boolean;
    /** The last request failed. Shows the message and Retry in the list. */
    error?: React.ReactNode;
    /** Retries the failed request. Defaults to `onLoadMore`. */
    onRetry?: () => void;
    /** Opened or closed. Load the first page on the first open. */
    onOpenChange?: (open: boolean) => void;
};

/**
 * Remembers every option seen, so a chosen option keeps its label after a new search drops it
 * from `options`. `seed` adds options the parent already knows (the saved selection).
 */
function useKnownOptions<O extends { value: string }>(options: ReadonlyArray<O>, seed: ReadonlyArray<O | undefined>) {
    const known = React.useRef(new Map<string, O>());
    for (const option of seed) if (option) known.current.set(option.value, option);
    for (const option of options) known.current.set(option.value, option);
    return known.current;
}

/** The error row shown in place of the options when the first page failed. */
function OptionsError({ error, onRetry }: { error: React.ReactNode; onRetry?: () => void }) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center gap-2 px-3 py-5 text-center text-description text-danger"
        >
            {error}
            {onRetry ? (
                <Button variant="outline" size="xs" onClick={onRetry}>
                    Retry
                </Button>
            ) : null}
        </div>
    );
}

/** Infinite scroll at the end of an option list. */
function OptionsLoadMore({ onLoadMore, hasMore = false, loadingMore = false, error, onRetry }: AsyncOptionsProps) {
    if (!onLoadMore || !hasMore) return null;
    return (
        <LoadMore
            size="sm"
            mode="auto"
            hasMore={hasMore}
            loading={loadingMore}
            onLoadMore={error ? (onRetry ?? onLoadMore) : onLoadMore}
            error={error}
        />
    );
}

export { OptionsError, OptionsLoadMore, useKnownOptions };
export type { AsyncOptionsProps };
