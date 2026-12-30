import * as React from 'react';

import { cn } from '../../lib/utils.js';

/**
 * A placeholder block for content that is loading. It sweeps rather than pulses, and stops under
 * reduced motion. Size it like the content it stands in for.
 */
function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="skeleton"
            aria-hidden="true"
            className={cn('animate-shimmer rounded-md bg-canvas-sunken skeleton-sweep', className)}
            {...props}
        />
    );
}

type SkeletonTextProps = React.ComponentProps<'div'> & {
    /** Number of lines. The last one is shorter. */
    lines?: number;
};

/** A paragraph of skeleton lines at body line height. */
function SkeletonText({ className, lines = 3, ...props }: SkeletonTextProps) {
    return (
        <div
            data-slot="skeleton-text"
            aria-hidden="true"
            className={cn('flex w-full flex-col gap-2 py-1', className)}
            {...props}
        >
            {Array.from({ length: lines }, (_, i) => (
                <Skeleton key={i} className={cn('h-3 rounded-sm', i === lines - 1 && lines > 1 ? 'w-3/5' : 'w-full')} />
            ))}
        </div>
    );
}

type SkeletonRowProps = React.ComponentProps<'div'> & {
    /** Show a leading avatar circle. */
    avatar?: boolean;
    /** Show a trailing short block, standing in for a badge or action. */
    trailing?: boolean;
};

/** A list or table row placeholder: avatar, two lines, a trailing block. Matches row density. */
function SkeletonRow({ className, avatar = true, trailing = true, ...props }: SkeletonRowProps) {
    return (
        <div
            data-slot="skeleton-row"
            aria-hidden="true"
            className={cn('flex items-center gap-3 px-4 py-3', className)}
            {...props}
        >
            {avatar ? <Skeleton className="size-8 shrink-0 rounded-full" /> : null}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <Skeleton className="h-3 w-2/5 rounded-sm" />
                <Skeleton className="h-2.5 w-3/5 rounded-sm" />
            </div>
            {trailing ? <Skeleton className="h-5 w-14 shrink-0 rounded-full" /> : null}
        </div>
    );
}

export { Skeleton, SkeletonText, SkeletonRow };
export type { SkeletonTextProps, SkeletonRowProps };

export type SkeletonProps = React.ComponentProps<typeof Skeleton>;
