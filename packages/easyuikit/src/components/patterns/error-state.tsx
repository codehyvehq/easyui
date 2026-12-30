'use client';

import * as React from 'react';
import { RotateCwIcon, TriangleAlertIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import {
    EmptyState,
    EmptyStateActions,
    EmptyStateDescription,
    EmptyStateMedia,
    EmptyStateTitle,
} from '../ui/empty-state.js';

type ErrorStateProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** What went wrong, e.g. "Couldn't load invoices". */
    title?: React.ReactNode;
    /** One line on what to do next. */
    description?: React.ReactNode;
    /** An HTTP status for a full error page, e.g. 404. Replaces the icon. */
    code?: number | string;
    /** Shows a Try again button. */
    onRetry?: () => void;
    /** The retry is running. */
    retrying?: boolean;
    /** Other actions after Try again, e.g. a link home. */
    actions?: React.ReactNode;
    /** `section` (default) sits inside the card whose content failed; `page` fills a screen. */
    variant?: 'section' | 'page';
    /** The title's heading level. Defaults to `h3`; use `h1` when the state is the whole page. */
    titleAs?: 'h1' | 'h2' | 'h3' | 'h4';
};

/**
 * What a section or screen shows when its data failed to load or the page does not exist: a
 * warning icon (or the status code), one line of copy, and a way forward. Uses `role="alert"`.
 */
function ErrorState({
    className,
    title = 'Something went wrong',
    description = 'Try again in a moment. If it keeps happening, contact support.',
    code,
    onRetry,
    retrying = false,
    actions,
    variant = 'section',
    titleAs = 'h3',
    ...props
}: ErrorStateProps) {
    const page = variant === 'page';
    return (
        <EmptyState
            data-slot="error-state"
            data-variant={variant}
            role="alert"
            size={page ? 'lg' : 'md'}
            className={cn(page && 'min-h-96', className)}
            {...props}
        >
            {code !== undefined ? (
                <p className="mb-2 text-meta font-medium text-ink-3 tabular-nums">Error {code}</p>
            ) : (
                <EmptyStateMedia className="bg-danger-bg text-danger-ink">
                    <TriangleAlertIcon strokeWidth={1.75} />
                </EmptyStateMedia>
            )}
            <EmptyStateTitle as={titleAs} className={cn(page && 'text-section-title')}>
                {title}
            </EmptyStateTitle>
            {description ? <EmptyStateDescription>{description}</EmptyStateDescription> : null}
            {onRetry || actions ? (
                <EmptyStateActions>
                    {onRetry ? (
                        <Button variant="outline" onClick={onRetry} loading={retrying}>
                            <RotateCwIcon strokeWidth={1.75} />
                            Try again
                        </Button>
                    ) : null}
                    {actions}
                </EmptyStateActions>
            ) : null}
        </EmptyState>
    );
}

export { ErrorState };
export type { ErrorStateProps };
