import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { Stat, StatDelta, StatDescription, StatLabel, StatValue } from '../ui/stat.js';
import type { StatSentiment, StatTrend } from '../ui/stat.js';

type StatTileProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** What the number measures, e.g. "Monthly revenue". */
    label: React.ReactNode;
    /** The figure, already formatted. */
    value: React.ReactNode;
    /** The change against the previous period, e.g. "+12.4%". */
    delta?: React.ReactNode;
    /** Direction of the change. Picks the arrow. Defaults to `flat`. */
    trend?: StatTrend;
    /** Whether the change is good. Defaults to up = positive; override for churn or latency. */
    sentiment?: StatSentiment;
    /** Context after the delta, e.g. "vs last month". */
    description?: React.ReactNode;
    /** Content under the figure, such as a `Meter` or a sparkline. */
    footer?: React.ReactNode;
    /** Value size. `md` (default) for a dashboard row, `sm` for dense grids. */
    size?: 'sm' | 'md';
};

/**
 * One metric in a card: label, figure, and an optional change against the previous period. Lay
 * tiles out in a grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-4`).
 */
function StatTile({
    className,
    label,
    value,
    delta,
    trend = 'flat',
    sentiment,
    description,
    footer,
    size = 'md',
    ...props
}: StatTileProps) {
    return (
        <div
            data-slot="stat-tile"
            className={cn(
                'flex min-w-0 flex-col gap-2 rounded-card border border-line bg-surface p-4 shadow-2xs',
                className,
            )}
            {...props}
        >
            <Stat>
                <StatLabel>{label}</StatLabel>
                <StatValue size={size}>{value}</StatValue>
                {delta || description ? (
                    <StatDescription>
                        {delta ? (
                            <StatDelta trend={trend} sentiment={sentiment}>
                                {delta}
                            </StatDelta>
                        ) : null}
                        {description ? <span className="truncate">{description}</span> : null}
                    </StatDescription>
                ) : null}
            </Stat>
            {footer ? <div data-slot="stat-tile-footer">{footer}</div> : null}
        </div>
    );
}

export { StatTile };
export type { StatTileProps };
