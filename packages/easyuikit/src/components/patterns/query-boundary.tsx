'use client';

import * as React from 'react';

import { ErrorState } from './error-state.js';
import type { ErrorStateProps } from './error-state.js';

/**
 * The part of a data query {@link QueryBoundary} reads. TanStack Query's result fits it, and so
 * does any loader that reports a status, its data and a way to try again.
 */
type QueryLike<T> = {
    status: 'pending' | 'error' | 'success';
    data: T | undefined;
    /** Runs the query again; Try again calls it. */
    refetch: () => unknown;
    /** A fetch is running, e.g. after Try again. */
    isFetching?: boolean;
};

type QueryBoundaryProps<T> = {
    query: QueryLike<T>;
    /** What stands in while the query is pending, e.g. skeleton rows. Announced as loading. */
    skeleton: React.ReactNode;
    /** The error state's title, e.g. "Couldn't load employees". */
    errorTitle?: React.ReactNode;
    /** The error state's description. */
    errorDescription?: React.ReactNode;
    /** The error state's heading level. */
    errorTitleAs?: ErrorStateProps['titleAs'];
    /** The loaded content. */
    children: (data: T) => React.ReactNode;
    /** The loading region's accessible name. Defaults to "Loading". */
    loadingLabel?: string;
};

/**
 * One query's three states in one place: its skeleton while pending, an {@link ErrorState} with
 * Try again when it failed, and its children with the data once loaded.
 */
function QueryBoundary<T>({
    query,
    skeleton,
    errorTitle,
    errorDescription,
    errorTitleAs,
    children,
    loadingLabel = 'Loading',
}: QueryBoundaryProps<T>) {
    if (query.status === 'pending') {
        return (
            <div data-slot="query-boundary" role="status" aria-label={loadingLabel} aria-busy="true">
                {skeleton}
            </div>
        );
    }
    if (query.status === 'error' || query.data === undefined) {
        return (
            <ErrorState
                data-slot="query-boundary"
                title={errorTitle}
                description={errorDescription}
                titleAs={errorTitleAs}
                onRetry={() => void query.refetch()}
                retrying={query.isFetching ?? false}
            />
        );
    }
    return <>{children(query.data)}</>;
}

export { QueryBoundary };
export type { QueryBoundaryProps, QueryLike };
