import * as React from 'react';
import { cva } from 'class-variance-authority';
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';

type StatTrend = 'up' | 'down' | 'flat';
type StatSentiment = 'positive' | 'negative' | 'neutral';

/** A metric: label, value, and an optional delta. Compose the parts below inside it. */
function Stat({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="stat" className={cn('flex min-w-0 flex-col gap-1', className)} {...props} />;
}

/** What the number measures, e.g. "Monthly revenue". */
function StatLabel({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="stat-label" className={cn('truncate text-description text-ink-3', className)} {...props} />;
}

/** Class variants for {@link StatValue}. */
const statValueVariants = cva('font-medium text-ink tabular-nums', {
    variants: {
        size: {
            sm: 'text-figure-sm',
            md: 'text-figure',
            lg: 'text-h3',
        },
    },
    defaultVariants: {
        size: 'md',
    },
});

/** The figure itself. Format it before passing it in. */
function StatValue({ className, size = 'md', ...props }: React.ComponentProps<'div'> & { size?: 'sm' | 'md' | 'lg' }) {
    return (
        <div
            data-slot="stat-value"
            data-size={size}
            className={cn(statValueVariants({ size }), className)}
            {...props}
        />
    );
}

/** Class variants for {@link StatDelta}. */
const statDeltaVariants = cva(
    'inline-flex w-fit items-center gap-0.5 text-meta font-medium tabular-nums [&_svg]:size-3.5 [&_svg]:shrink-0',
    {
        variants: {
            sentiment: {
                positive: 'text-success-ink',
                negative: 'text-danger-ink',
                neutral: 'text-ink-3',
            },
        },
        defaultVariants: {
            sentiment: 'neutral',
        },
    },
);

type StatDeltaProps = React.ComponentProps<'span'> & {
    /** Direction of the change. Picks the arrow. */
    trend?: StatTrend;
    /**
     * Whether the change is good. Defaults to up = positive, down = negative. Override it for
     * metrics where down is good, such as churn or latency.
     */
    sentiment?: StatSentiment;
};

/** The change against a previous period, e.g. "+12.4%". */
function StatDelta({ className, trend = 'flat', sentiment, children, ...props }: StatDeltaProps) {
    const resolved: StatSentiment =
        sentiment ?? (trend === 'up' ? 'positive' : trend === 'down' ? 'negative' : 'neutral');
    const Icon = trend === 'up' ? ArrowUpRightIcon : trend === 'down' ? ArrowDownRightIcon : MinusIcon;

    return (
        <span
            data-slot="stat-delta"
            data-trend={trend}
            data-sentiment={resolved}
            className={cn(statDeltaVariants({ sentiment: resolved }), className)}
            {...props}
        >
            <Icon aria-hidden="true" strokeWidth={1.75} />
            {children}
        </span>
    );
}

/** Context under the value, e.g. "vs last month". */
function StatDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="stat-description"
            className={cn('flex items-center gap-1.5 text-meta text-ink-3', className)}
            {...props}
        />
    );
}

export { Stat, StatLabel, StatValue, StatDelta, StatDescription, statValueVariants, statDeltaVariants };
export type { StatDeltaProps, StatTrend, StatSentiment };

export type StatProps = React.ComponentProps<typeof Stat>;
export type StatLabelProps = React.ComponentProps<typeof StatLabel>;
export type StatValueProps = React.ComponentProps<typeof StatValue>;
export type StatDescriptionProps = React.ComponentProps<typeof StatDescription>;
