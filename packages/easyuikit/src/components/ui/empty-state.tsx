import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link EmptyState}. */
const emptyStateVariants = cva('flex w-full flex-col items-center justify-center gap-1 px-6 text-center', {
    variants: {
        variant: {
            default: '',
            dashed: 'rounded-card border border-dashed border-line-strong',
        },
        size: {
            sm: 'py-8',
            md: 'py-12',
            lg: 'min-h-72 py-16',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'md',
    },
});

type EmptyStateProps = React.ComponentProps<'div'> & VariantProps<typeof emptyStateVariants>;

/**
 * What a list, table or page shows when there is nothing in it yet: an icon, a title, one line
 * of copy and at most one or two actions. Sits inside the card it replaces the content of; use
 * `variant="dashed"` when it stands alone.
 */
function EmptyState({ className, variant, size, ...props }: EmptyStateProps) {
    return <div data-slot="empty-state" className={cn(emptyStateVariants({ variant, size }), className)} {...props} />;
}

/** The icon above the title, on a quiet tile. Pass a lucide icon as the child. */
function EmptyStateMedia({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="empty-state-media"
            aria-hidden="true"
            className={cn(
                'mb-2 grid size-9 place-items-center rounded-lg bg-canvas-sunken text-ink-3 [&_svg]:size-4 [&_svg]:shrink-0',
                className,
            )}
            {...props}
        />
    );
}

/**
 * What is empty, e.g. "No invoices yet". An `h3` by default; pass `as` to fit the page's outline,
 * e.g. `h1` when the state is the whole page.
 */
function EmptyStateTitle({
    className,
    as: Heading = 'h3',
    ...props
}: React.ComponentProps<'h3'> & { as?: 'h1' | 'h2' | 'h3' | 'h4' }) {
    return (
        <Heading data-slot="empty-state-title" className={cn('text-body font-medium text-ink', className)} {...props} />
    );
}

/** One line on what will appear here, or how to start. */
function EmptyStateDescription({ className, ...props }: React.ComponentProps<'p'>) {
    return (
        <p
            data-slot="empty-state-description"
            className={cn('max-w-sm text-description text-ink-2', className)}
            {...props}
        />
    );
}

/** The call to action. One primary button, optionally one secondary. */
function EmptyStateActions({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="empty-state-actions"
            className={cn('mt-3 flex flex-wrap items-center justify-center gap-2', className)}
            {...props}
        />
    );
}

export { EmptyState, EmptyStateMedia, EmptyStateTitle, EmptyStateDescription, EmptyStateActions, emptyStateVariants };
export type { EmptyStateProps };

export type EmptyStateMediaProps = React.ComponentProps<typeof EmptyStateMedia>;
export type EmptyStateTitleProps = React.ComponentProps<typeof EmptyStateTitle>;
export type EmptyStateDescriptionProps = React.ComponentProps<typeof EmptyStateDescription>;
export type EmptyStateActionsProps = React.ComponentProps<typeof EmptyStateActions>;
