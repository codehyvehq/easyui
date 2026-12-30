'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { useInfiniteScroll } from '../../hooks/use-infinite-scroll.js';
import { Button } from './button.js';
import { Spinner } from './spinner.js';

type LoadMoreProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** More items exist. When false, `end` shows instead (or nothing). */
    hasMore: boolean;
    /** A batch is loading. Pass it for network loads so one runs at a time. */
    loading?: boolean;
    /** Loads the next batch. */
    onLoadMore: () => void;
    /**
     * `button` (default): a Load more button. `auto`: infinite scroll, loading as this row comes
     * within 240px of the bottom of the scroll area (a height-capped ancestor, else the page).
     */
    mode?: 'button' | 'auto';
    /** Progress beside the button, e.g. "20 of 120". */
    status?: React.ReactNode;
    /** Shown once everything is loaded, e.g. "All 120 members loaded". */
    end?: React.ReactNode;
    /** A failed load. Shows the message and a Retry button, and pauses infinite scroll. */
    error?: React.ReactNode;
    /** Button text. Defaults to "Load more". */
    label?: string;
    /** `sm` for menus and dropdowns, `md` (default) under lists and tables. */
    size?: 'sm' | 'md';
};

/**
 * The row under a list, table or grid that loads in batches: a Load more button, or (with
 * `mode="auto"`) an infinite-scroll sentinel with a spinner while the next batch loads. Renders
 * nothing once everything is loaded, unless `end` is set.
 */
function LoadMore({
    hasMore,
    loading = false,
    onLoadMore,
    mode = 'button',
    status,
    end,
    error,
    label = 'Load more',
    size = 'md',
    className,
    ...props
}: LoadMoreProps) {
    const sentinel = useInfiniteScroll({
        hasMore,
        loading,
        onLoadMore,
        disabled: mode !== 'auto' || Boolean(error),
    });
    if (!hasMore && !end) return null;

    let content: React.ReactNode;
    if (!hasMore) {
        content = <span className="text-ink-3">{end}</span>;
    } else if (error) {
        content = (
            <>
                <span className="text-danger">{error}</span>
                <Button variant="outline" size={size === 'sm' ? 'xs' : 'sm'} onClick={onLoadMore}>
                    Retry
                </Button>
            </>
        );
    } else if (mode === 'auto') {
        content = loading ? (
            <span className="inline-flex items-center gap-2 text-ink-3">
                <Spinner label="Loading more" />
                Loading more…
            </span>
        ) : (
            <span className="text-ink-3 tabular-nums">{status}</span>
        );
    } else {
        content = (
            <>
                {status ? <span className="text-ink-3 tabular-nums">{status}</span> : null}
                <Button variant="outline" size={size === 'sm' ? 'xs' : 'sm'} loading={loading} onClick={onLoadMore}>
                    {label}
                </Button>
            </>
        );
    }

    return (
        <div data-slot="load-more" aria-live="polite" className={className} {...props}>
            <div
                className={cn(
                    'flex items-center justify-center gap-3 text-description',
                    size === 'sm' ? 'min-h-9 px-3 py-1' : 'min-h-12 px-4 py-2',
                )}
            >
                {content}
            </div>
            {mode === 'auto' && hasMore ? <div ref={sentinel} aria-hidden className="h-px" /> : null}
        </div>
    );
}

export { LoadMore };
export type { LoadMoreProps };
