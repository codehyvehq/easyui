'use client';

import * as React from 'react';

/** One page from an API: the items, the cursor for the next page, and the total if known. */
type AsyncPage<T> = {
    items: Array<T>;
    /** Pass back to get the next page. `null` or missing means this was the last page. */
    nextCursor?: string | null;
    /** All matching items on the server, for "20 of 120". */
    total?: number;
};

/** What a loader gets for each request. */
type AsyncLoadParams = {
    /** The settled (debounced) search text, trimmed. */
    query: string;
    /** `null` for the first page. */
    cursor: string | null;
    /** Aborted when a newer request replaces this one or the component unmounts. */
    signal: AbortSignal;
};

type UseAsyncListOptions<T> = {
    /** Fetches one page. Throw (or reject) on failure; aborted requests are ignored. */
    load: (params: AsyncLoadParams) => Promise<AsyncPage<T>>;
    /** Initial search text. */
    initialQuery?: string;
    /** Quiet period before a search fires, in ms. Defaults to 250. */
    debounceMs?: number;
    /** Hold off loading until true, e.g. until a dropdown first opens. Defaults to true. */
    enabled?: boolean;
    /** Start over from the first page when any of these change, e.g. a sort or a filter. */
    deps?: ReadonlyArray<unknown>;
};

type AsyncListState<T> = {
    /** Items loaded so far, across pages. */
    items: Array<T>;
    /** The search text as typed. Bind it to the input. */
    query: string;
    setQuery: (query: string) => void;
    /** The first page is loading (initial load, a new search, a reload). `items` keeps the previous results meanwhile. */
    loading: boolean;
    /** A next page is loading. */
    loadingMore: boolean;
    /** The last request failed. `retry` repeats it. */
    error: Error | null;
    /** More pages exist. */
    hasMore: boolean;
    /** The server's total, when the API returns one. */
    total: number | undefined;
    /** Loads the next page. Ignored while anything is loading or when there is no next page. */
    loadMore: () => void;
    /** Reloads from the first page with the current query. */
    reload: () => void;
    /** Repeats the request that failed. */
    retry: () => void;
};

/**
 * Loads a searchable, paged list from an API: debounced search, cursor pages, abort on a newer
 * request, and one error state with retry. Feed its state to {@link Combobox}, `MultiSelect`,
 * `DataTable` (`pagination="infinite"`), or a `Table` / `List` with `LoadMore`.
 *
 * @example
 * const people = useAsyncList({
 *   load: ({ query, cursor, signal }) =>
 *     fetch(`/api/people?q=${query}&cursor=${cursor ?? ""}`, { signal }).then((r) => r.json()),
 * });
 */
export function useAsyncList<T>({
    load,
    initialQuery = '',
    debounceMs = 250,
    enabled = true,
    deps = [],
}: UseAsyncListOptions<T>): AsyncListState<T> {
    const [query, setQuery] = React.useState(initialQuery);
    const [settledQuery, setSettledQuery] = React.useState(initialQuery.trim());
    const [items, setItems] = React.useState<Array<T>>([]);
    const [cursor, setCursor] = React.useState<string | null>(null);
    const [hasMore, setHasMore] = React.useState(false);
    const [total, setTotal] = React.useState<number | undefined>(undefined);
    const [loading, setLoading] = React.useState(enabled);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [error, setError] = React.useState<Error | null>(null);
    const [reloadKey, setReloadKey] = React.useState(0);

    const loadRef = React.useRef(load);
    loadRef.current = load;
    const controller = React.useRef<AbortController | null>(null);
    const failed = React.useRef<'first' | 'more' | null>(null);
    const depsKey = JSON.stringify(deps);

    // Debounce the typed query. Clearing the box searches at once.
    React.useEffect(() => {
        const next = query.trim();
        if (next === '' || debounceMs <= 0) {
            setSettledQuery(next);
            return;
        }
        const timer = window.setTimeout(() => setSettledQuery(next), debounceMs);
        return () => window.clearTimeout(timer);
    }, [query, debounceMs]);

    const run = React.useCallback(
        async (from: string | null) => {
            controller.current?.abort();
            const current = new AbortController();
            controller.current = current;
            const first = from === null;
            if (first) setLoading(true);
            else setLoadingMore(true);
            setError(null);
            try {
                const page = await loadRef.current({
                    query: settledQuery,
                    cursor: from,
                    signal: current.signal,
                });
                if (current.signal.aborted) return;
                setItems((previous) => (first ? page.items : [...previous, ...page.items]));
                setCursor(page.nextCursor ?? null);
                setHasMore(page.nextCursor !== undefined && page.nextCursor !== null);
                setTotal(page.total);
                failed.current = null;
            } catch (caught) {
                if (current.signal.aborted) return;
                failed.current = first ? 'first' : 'more';
                setError(caught instanceof Error ? caught : new Error(String(caught)));
                // A failed first page drops the old results: they belong to another query or sort.
                if (first) {
                    setItems([]);
                    setHasMore(false);
                    setTotal(undefined);
                }
            } finally {
                if (!current.signal.aborted) {
                    setLoading(false);
                    setLoadingMore(false);
                }
            }
        },
        [settledQuery],
    );

    // First page: on enable, on a new search, on a deps change, on reload.
    React.useEffect(() => {
        if (!enabled) return;
        void run(null);
    }, [enabled, run, depsKey, reloadKey]);

    React.useEffect(() => () => controller.current?.abort(), []);

    const loadMore = React.useCallback(() => {
        if (loading || loadingMore || !hasMore) return;
        // After a failed next page, a Load more or Retry click repeats it; any other error waits.
        if (error && failed.current !== 'more') return;
        void run(cursor);
    }, [loading, loadingMore, hasMore, error, run, cursor]);

    const reload = React.useCallback(() => setReloadKey((key) => key + 1), []);

    const retry = React.useCallback(() => {
        if (failed.current === 'more') void run(cursor);
        else reload();
    }, [run, cursor, reload]);

    return {
        items,
        query,
        setQuery,
        loading,
        loadingMore,
        error,
        hasMore,
        total,
        loadMore,
        reload,
        retry,
    };
}

export type { AsyncLoadParams, AsyncListState, AsyncPage, UseAsyncListOptions };
