import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Alert}. */
const alertVariants = cva(
    'relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-card border px-4 py-3 text-body has-[>svg]:grid-cols-[--spacing(4)_1fr] has-[>svg]:gap-x-2.5 [&>svg]:size-4 [&>svg]:translate-y-0.5',
    {
        variants: {
            tone: {
                neutral: 'border-line bg-surface-sunken [&>svg]:text-ink-3',
                brand: 'border-brand-line bg-brand-bg [&>svg]:text-brand-deep',
                info: 'border-info-line bg-info-bg [&>svg]:text-info',
                success: 'border-success-line bg-success-bg [&>svg]:text-success',
                warning: 'border-warning-line bg-warning-bg [&>svg]:text-warning',
                danger: 'border-danger-line bg-danger-bg [&>svg]:text-danger',
            },
        },
        defaultVariants: {
            tone: 'neutral',
        },
    },
);

type AlertProps = React.ComponentProps<'div'> & VariantProps<typeof alertVariants>;

/**
 * An inline callout inside a page or card: a note, a warning, an error to act on. Put a lucide
 * icon first, then {@link AlertTitle}, {@link AlertDescription} and {@link AlertActions}.
 */
function Alert({ className, tone = 'neutral', role, ...props }: AlertProps) {
    return (
        <div
            data-slot="alert"
            data-tone={tone}
            role={role ?? (tone === 'danger' ? 'alert' : 'status')}
            className={cn(alertVariants({ tone }), className)}
            {...props}
        />
    );
}

/** One line saying what happened. */
function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div data-slot="alert-title" className={cn('col-start-2 min-h-5 font-medium text-ink', className)} {...props} />
    );
}

/** What it means and what to do, in a sentence or two. */
function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="alert-description"
            className={cn('col-start-2 text-description text-ink-2 [&_p]:text-pretty', className)}
            {...props}
        />
    );
}

/** Buttons under the description. Keep it to one or two. */
function AlertActions({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="alert-actions"
            className={cn('col-start-2 mt-2 flex flex-wrap items-center gap-2', className)}
            {...props}
        />
    );
}

export { Alert, AlertTitle, AlertDescription, AlertActions, alertVariants };
export type { AlertProps };

export type AlertTitleProps = React.ComponentProps<typeof AlertTitle>;
export type AlertDescriptionProps = React.ComponentProps<typeof AlertDescription>;
export type AlertActionsProps = React.ComponentProps<typeof AlertActions>;
