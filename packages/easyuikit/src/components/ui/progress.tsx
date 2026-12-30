'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Progress as ProgressPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Progress}'s track. */
const progressVariants = cva('relative w-full overflow-hidden rounded-full bg-canvas-sunken', {
    variants: {
        size: {
            sm: 'h-1',
            md: 'h-1.5',
            lg: 'h-2',
        },
    },
    defaultVariants: {
        size: 'md',
    },
});

/** Class variants for {@link Progress}'s fill. */
const progressIndicatorVariants = cva(
    'h-full w-full flex-1 rounded-full transition-transform duration-moderate ease-standard',
    {
        variants: {
            tone: {
                brand: 'bg-brand',
                success: 'bg-success',
                warning: 'bg-warning',
                danger: 'bg-danger',
                neutral: 'bg-ink-3',
            },
        },
        defaultVariants: {
            tone: 'brand',
        },
    },
);

type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root> &
    VariantProps<typeof progressVariants> &
    VariantProps<typeof progressIndicatorVariants>;

/**
 * How far a task has got, 0 to `max` (default 100). Pass `value={null}` for an indeterminate bar.
 * For a quantity against a limit (seats, storage), use `Meter` instead.
 */
function Progress({ className, value, max = 100, size, tone, ...props }: ProgressProps) {
    const indeterminate = value === null || value === undefined;
    const pct = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <ProgressPrimitive.Root
            data-slot="progress"
            value={value}
            max={max}
            className={cn(progressVariants({ size }), className)}
            {...props}
        >
            <ProgressPrimitive.Indicator
                data-slot="progress-indicator"
                className={cn(
                    progressIndicatorVariants({ tone }),
                    indeterminate && 'animate-shimmer skeleton-sweep opacity-40',
                )}
                style={indeterminate ? undefined : { transform: `translateX(-${100 - pct}%)` }}
            />
        </ProgressPrimitive.Root>
    );
}

export { Progress, progressVariants, progressIndicatorVariants };
export type { ProgressProps };
