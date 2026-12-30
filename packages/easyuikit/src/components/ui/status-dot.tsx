import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link StatusDot}'s dot. */
const statusDotVariants = cva('inline-block shrink-0 rounded-full', {
    variants: {
        tone: {
            neutral: 'bg-ink-4 [--pulse-color:var(--color-ink-4)]',
            brand: 'bg-brand [--pulse-color:var(--color-brand)]',
            success: 'bg-success [--pulse-color:var(--color-success)]',
            warning: 'bg-warning [--pulse-color:var(--color-warning)]',
            danger: 'bg-danger [--pulse-color:var(--color-danger)]',
            info: 'bg-info [--pulse-color:var(--color-info)]',
        },
        size: {
            sm: 'size-1.5',
            md: 'size-2',
        },
        pulse: {
            true: 'animate-pulse-ring',
            false: '',
        },
    },
    defaultVariants: {
        tone: 'neutral',
        size: 'md',
        pulse: false,
    },
});

type StatusDotProps = React.ComponentProps<'span'> &
    VariantProps<typeof statusDotVariants> & {
        /**
         * Accessible name when the dot stands alone, e.g. "Online". Not needed when children give
         * the status in words.
         */
        label?: string;
    };

/**
 * A small coloured dot for live state: online, syncing, failed. `pulse` adds a ring for
 * something happening right now, and stops under reduced motion. With children it renders the
 * dot followed by the text.
 */
function StatusDot({ className, tone, size, pulse, label, children, ...props }: StatusDotProps) {
    const dot = (
        <span
            data-slot="status-dot"
            data-tone={tone ?? 'neutral'}
            role={label && !children ? 'img' : undefined}
            aria-label={label && !children ? label : undefined}
            aria-hidden={label && !children ? undefined : true}
            className={cn(statusDotVariants({ tone, size, pulse }), !children && className)}
            {...(children ? {} : props)}
        />
    );

    if (!children) return dot;

    return (
        <span
            data-slot="status-dot-label"
            className={cn('inline-flex items-center gap-1.5 text-description text-ink-2', className)}
            {...props}
        >
            {dot}
            {children}
        </span>
    );
}

export { StatusDot, statusDotVariants };
export type { StatusDotProps };
