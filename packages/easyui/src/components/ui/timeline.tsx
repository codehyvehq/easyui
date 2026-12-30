import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** An activity feed: events in order, joined by a thin rail. Newest first is the usual order. */
function Timeline({ className, ...props }: React.ComponentProps<'ol'>) {
    return <ol data-slot="timeline" className={cn('flex flex-col', className)} {...props} />;
}

/** One event. The rail runs from its indicator down to the next item's. */
function TimelineItem({ className, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            data-slot="timeline-item"
            className={cn(
                'relative flex gap-3 pb-5 last:pb-0',
                'before:absolute before:top-7 before:bottom-1 before:left-3 before:w-px before:-translate-x-1/2 before:bg-line last:before:hidden',
                className,
            )}
            {...props}
        />
    );
}

/** Class variants for {@link TimelineIndicator}. */
const timelineIndicatorVariants = cva(
    "relative flex size-6 shrink-0 items-center justify-center rounded-full border [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
    {
        variants: {
            tone: {
                neutral: 'border-line bg-surface text-ink-3',
                brand: 'border-brand-line bg-brand-bg text-brand-deep',
                success: 'border-success-line bg-success-bg text-success-ink',
                warning: 'border-warning-line bg-warning-bg text-warning-ink',
                danger: 'border-danger-line bg-danger-bg text-danger-ink',
            },
        },
        defaultVariants: {
            tone: 'neutral',
        },
    },
);

type TimelineIndicatorProps = React.ComponentProps<'span'> & VariantProps<typeof timelineIndicatorVariants>;

/** The marker on the rail. Pass an icon or an avatar as children; with none it shows a dot. */
function TimelineIndicator({ className, tone = 'neutral', children, ...props }: TimelineIndicatorProps) {
    return (
        <span
            data-slot="timeline-indicator"
            data-tone={tone}
            aria-hidden
            className={cn(timelineIndicatorVariants({ tone }), className)}
            {...props}
        >
            {children ?? <span className="size-1.5 rounded-full bg-current" />}
        </span>
    );
}

/** The text column beside the indicator. */
function TimelineContent({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="timeline-content"
            className={cn('flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5', className)}
            {...props}
        />
    );
}

/** What happened, in one line. Bold the actor or object with `<span className="font-medium text-ink">`. */
function TimelineTitle({ className, ...props }: React.ComponentProps<'p'>) {
    return <p data-slot="timeline-title" className={cn('text-body text-ink-2', className)} {...props} />;
}

/** Optional detail under the title: a quote, a diff, a reason. */
function TimelineDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="timeline-description" className={cn('text-description text-ink-3', className)} {...props} />;
}

/** When it happened. Pass `dateTime` with the ISO value; show a relative or short date. */
function TimelineTime({ className, ...props }: React.ComponentProps<'time'>) {
    return <time data-slot="timeline-time" className={cn('text-meta text-ink-3 tabular-nums', className)} {...props} />;
}

export {
    Timeline,
    TimelineItem,
    TimelineIndicator,
    TimelineContent,
    TimelineTitle,
    TimelineDescription,
    TimelineTime,
    timelineIndicatorVariants,
};
export type { TimelineIndicatorProps };

export type TimelineProps = React.ComponentProps<typeof Timeline>;
export type TimelineItemProps = React.ComponentProps<typeof TimelineItem>;
export type TimelineContentProps = React.ComponentProps<typeof TimelineContent>;
export type TimelineTitleProps = React.ComponentProps<typeof TimelineTitle>;
export type TimelineDescriptionProps = React.ComponentProps<typeof TimelineDescription>;
export type TimelineTimeProps = React.ComponentProps<typeof TimelineTime>;
