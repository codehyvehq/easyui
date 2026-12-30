'use client';

import * as React from 'react';
import { SearchXIcon } from 'lucide-react';

import { Button } from '../ui/button.js';
import {
    EmptyState,
    EmptyStateActions,
    EmptyStateDescription,
    EmptyStateMedia,
    EmptyStateTitle,
} from '../ui/empty-state.js';
import { SkeletonRow } from '../ui/skeleton.js';
import { ErrorState } from './error-state.js';

/** What a list shows instead of its rows. */
type ListState = 'loading' | 'empty' | 'no-match' | 'error';

/**
 * The state a list is in, or `"ready"` when it has rows to show: loading before the first
 * page, error when that failed, `no-match` when filters hide everything, `empty` when there is
 * nothing at all.
 */
function listStateOf({
    status,
    count,
    filtered,
}: {
    status: 'pending' | 'error' | 'success';
    count: number;
    filtered: boolean;
}): ListState | 'ready' {
    if (status === 'pending') return 'loading';
    if (status === 'error') return 'error';
    if (count > 0) return 'ready';
    return filtered ? 'no-match' : 'empty';
}

type ListStateViewProps = {
    state: ListState;
    /** Skeleton rows while loading. Defaults to 5. */
    rows?: number;
    /** Whether skeleton rows show a leading avatar. Defaults to `true`. */
    avatar?: boolean;
    /** The empty state's icon, a lucide icon element. */
    icon?: React.ReactNode;
    /** The empty state's title, e.g. "No employees yet". */
    emptyTitle: React.ReactNode;
    /** One line on how to start. */
    emptyDescription?: React.ReactNode;
    /** The empty state's action, e.g. an Add employee button. */
    emptyAction?: React.ReactNode;
    /** The no-match title. Defaults to "No results". */
    noMatchTitle?: React.ReactNode;
    /** The no-match description. Defaults to a hint to change the filters. */
    noMatchDescription?: React.ReactNode;
    /** Clears the filters; shows Clear filters on no-match. */
    onClearFilters?: () => void;
    /** The error title, e.g. "Couldn't load employees". */
    errorTitle?: React.ReactNode;
    /** Runs the query again; shows Try again on error. */
    onRetry?: () => void;
    /** The retry is running. */
    retrying?: boolean;
    /** The state titles' heading level. Defaults to `h3`. */
    titleAs?: 'h2' | 'h3' | 'h4';
};

/**
 * A list's loading, empty, no-match and error states in one component, to sit in a `ListCard`
 * where the rows go. Loading is announced as busy; error uses `role="alert"`.
 */
function ListStateView({
    state,
    rows = 5,
    avatar = true,
    icon,
    emptyTitle,
    emptyDescription,
    emptyAction,
    noMatchTitle = 'No results',
    noMatchDescription = 'Nothing matches these filters. Try changing or clearing them.',
    onClearFilters,
    errorTitle,
    onRetry,
    retrying,
    titleAs = 'h3',
}: ListStateViewProps) {
    switch (state) {
        case 'loading':
            return (
                <div
                    data-slot="list-state-view"
                    data-state="loading"
                    role="status"
                    aria-label="Loading"
                    aria-busy="true"
                    className="divide-y divide-line-2"
                >
                    {Array.from({ length: rows }, (_, i) => (
                        <SkeletonRow key={i} avatar={avatar} />
                    ))}
                </div>
            );
        case 'error':
            return (
                <ErrorState
                    data-slot="list-state-view"
                    data-state="error"
                    title={errorTitle}
                    titleAs={titleAs}
                    onRetry={onRetry}
                    retrying={retrying}
                />
            );
        case 'no-match':
            return (
                <EmptyState data-slot="list-state-view" data-state="no-match">
                    <EmptyStateMedia>
                        <SearchXIcon strokeWidth={1.75} />
                    </EmptyStateMedia>
                    <EmptyStateTitle as={titleAs}>{noMatchTitle}</EmptyStateTitle>
                    <EmptyStateDescription>{noMatchDescription}</EmptyStateDescription>
                    {onClearFilters ? (
                        <EmptyStateActions>
                            <Button variant="outline" onClick={onClearFilters}>
                                Clear filters
                            </Button>
                        </EmptyStateActions>
                    ) : null}
                </EmptyState>
            );
        case 'empty':
            return (
                <EmptyState data-slot="list-state-view" data-state="empty">
                    {icon ? <EmptyStateMedia>{icon}</EmptyStateMedia> : null}
                    <EmptyStateTitle as={titleAs}>{emptyTitle}</EmptyStateTitle>
                    {emptyDescription ? <EmptyStateDescription>{emptyDescription}</EmptyStateDescription> : null}
                    {emptyAction ? <EmptyStateActions>{emptyAction}</EmptyStateActions> : null}
                </EmptyState>
            );
    }
}

export { ListStateView, listStateOf };
export type { ListState, ListStateViewProps };
