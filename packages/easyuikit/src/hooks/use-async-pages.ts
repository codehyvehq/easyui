'use client';

import * as React from 'react';

/** One numbered page from an API: its items and the total across all pages. */
type AsyncPageResult<T> = { items: Array<T>; total: number };

/** What a page loader gets for each request. */
type AsyncPageParams = {
    /** The settled (debounced) search text, trimmed. */
    query: string;
    /** The page to load, from 1. */
    page: number;
    pageSize: number;
    /** Aborted when a newer request replaces this one or the component unmounts. */
    signal: AbortSignal;
};

type UseAsyncPagesOptions<T> = {
    /** Fetches one page. Throw (or reject) on failure; aborted requests are ignored. */
    load: (params: AsyncPageParams) => Promise<AsyncPageResult<T>>;
    /** Rows per page to start with. Defaults to 10. */
    initialPageSize?: number;
    /** Initial search text. */
    initialQuery?: string;
    /** Quiet period before a search fires, in ms. Defaults to 250. */
    debounceMs?: number;
    /** Hold off loading until true. Defaults to true. */
    enabled?: boolean;
    /** Go back to page 1 and reload when any of these change, e.g. a sort or a filter. */
    deps?: ReadonlyArray<unknown>;
};

type AsyncPagesState<T> = {
    /** The current page's items. While another page loads, they stay until it arrives. */
    items: Array<T>;
    /** Items across all pages. `0` until the first page arrives. */
    total: number;
    /** The current page, from 1. */
    page: number;
    setPage: (page: number) => void;
    pageSize: number;
    /** Changes the page size and goes back to page 1. */
    setPageSize: (pageSize: number) => void;
    pageCount: number;
    /** The search text as typed. Bind it to the input. A new search goes back to page 1. */
    query: string;
    setQuery: (query: string) => void;
    /** A page is loading. */
    loading: boolean;
    /** Nothing has loaded yet (the first request, or every request so far failed). */
    initialLoading: boolean;
    /** The last request failed. `retry` repeats it. */
    error: Error | null;
    /** Repeats the last request. */
    retry: () => void;
};

/**
 * Loads numbered pages from an API for a {@link Pager}, `Pagination` or a `DataTable` with
 * `manualPagination`: debounced search, page and page size, abort on a newer request, and an
 * error state with retry. A new search, page size or `deps` change goes back to page 1. For
 * load more and infinite scroll, use `useAsyncList`.
 *
 * @example
 * const invoices = useAsyncPages({
 *   load: ({ query, page, pageSize, signal }) =>
 *     fetch(`/api/invoices?q=${query}&page=${page}&per_page=${pageSize}`, { signal }).then((r) =>
 *       r.json(),
 *     ),
 * });
 */
export function useAsyncPages<T>({
    load,
    initialPageSize = 10,
    initialQuery = '',
    debounceMs = 250,
    enabled = true,
    deps = [],
}: UseAsyncPagesOptions<T>): AsyncPagesState<T> {
    const [query, setQueryState] = React.useState(initialQuery);
    const [settledQuery, setSettledQuery] = React.useState(initialQuery.trim());
    const [page, setPageState] = React.useState(1);
    const [pageSize, setPageSizeState] = React.useState(initialPageSize);
    const [items, setItems] = React.useState<Array<T>>([]);
    const [total, setTotal] = React.useState(0);
    const [loaded, setLoaded] = React.useState(false);
    const [loading, setLoading] = React.useState(enabled);
    const [error, setError] = React.useState<Error | null>(null);
    const [retryKey, setRetryKey] = React.useState(0);

    const loadRef = React.useRef(load);
    loadRef.current = load;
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

    // A new search or deps change starts from page 1.
    const firstRun = React.useRef(true);
    React.useEffect(() => {
        if (firstRun.current) {
            firstRun.current = false;
            return;
        }
        setPageState(1);
    }, [settledQuery, depsKey]);

    React.useEffect(() => {
        if (!enabled) return;
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        loadRef
            .current({
                query: settledQuery,
                page,
                pageSize,
                signal: controller.signal,
            })
            .then((result) => {
                if (controller.signal.aborted) return;
                setItems(result.items);
                setTotal(result.total);
                setLoaded(true);
                // The page ran past the end (rows were deleted): show the last page instead.
                const last = Math.max(1, Math.ceil(result.total / pageSize));
                if (page > last) setPageState(last);
            })
            .catch((caught: unknown) => {
                if (controller.signal.aborted) return;
                setError(caught instanceof Error ? caught : new Error(String(caught)));
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [enabled, settledQuery, page, pageSize, depsKey, retryKey]);

    const setPage = React.useCallback((next: number) => setPageState(Math.max(1, next)), []);
    const setPageSize = React.useCallback((next: number) => {
        setPageSizeState(next);
        setPageState(1);
    }, []);
    const setQuery = React.useCallback((next: string) => setQueryState(next), []);
    const retry = React.useCallback(() => setRetryKey((key) => key + 1), []);

    return {
        items,
        total,
        page,
        setPage,
        pageSize,
        setPageSize,
        pageCount: Math.max(1, Math.ceil(total / pageSize)),
        query,
        setQuery,
        loading,
        initialLoading: !loaded && (loading || error !== null),
        error,
        retry,
    };
}

export type { AsyncPageParams, AsyncPageResult, AsyncPagesState, UseAsyncPagesOptions };
