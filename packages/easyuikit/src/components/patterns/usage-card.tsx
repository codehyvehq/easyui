'use client';

import * as React from 'react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Badge } from '../ui/badge.js';
import { Meter } from '../ui/meter.js';

/** One thing that is counted against a limit of the plan. */
type UsageItem = {
    label: string;
    /** An icon of the thing, in the color of its label. */
    icon?: React.ReactNode;
    value: number;
    /** The limit of the plan. Without it there is none, and no bar is drawn. */
    max?: number;
    /** After the numbers, such as "GB". */
    unit?: string;
    /** What happens at the limit, or what is close to it. Shown from 80% on. */
    note?: React.ReactNode;
};

type UsageCardProps = Omit<React.ComponentProps<'section'>, 'title'> & {
    /** Defaults to "Usage". */
    title?: React.ReactNode;
    /** The period and when it starts again, such as "March · starts again on 1 April". */
    period?: React.ReactNode;
    /** At the end of the heading, such as a button to a larger plan. */
    action?: React.ReactNode;
    items: ReadonlyArray<UsageItem>;
};

/** What a workspace uses of its plan: every limit with its share, and a word where one is close. */
function UsageCard({ title = 'Usage', period, action, items, className, ...props }: UsageCardProps) {
    const locale = useLocale();
    const id = React.useId();
    return (
        <section
            data-slot="usage-card"
            aria-labelledby={id}
            className={cn('flex flex-col rounded-card border border-line bg-surface shadow-2xs', className)}
            {...props}
        >
            <div className="flex items-start justify-between gap-3 px-4 pt-3.5 pb-3">
                <div className="flex min-w-0 flex-col">
                    <h3 id={id} className="text-body font-medium text-ink">
                        {title}
                    </h3>
                    {period ? <p className="text-description text-ink-3">{period}</p> : null}
                </div>
                {action}
            </div>
            <ul className="flex flex-1 flex-col divide-y divide-line-2 border-t border-line-2">
                {items.map(({ label, icon, value, max, unit, note }) => {
                    const share = max ? value / max : 0;
                    const suffix = unit ? ` ${unit}` : '';
                    return (
                        <li key={label} className="flex flex-1 flex-col justify-center gap-2 px-4 py-3">
                            <div className="flex items-center gap-2 text-description">
                                {icon ? (
                                    <span aria-hidden className="text-ink-3 [&_svg]:size-4">
                                        {icon}
                                    </span>
                                ) : null}
                                <span className="truncate text-ink">{label}</span>
                                {share >= 1 ? (
                                    <Badge tone="danger" size="sm">
                                        Limit reached
                                    </Badge>
                                ) : share >= 0.8 ? (
                                    <Badge tone="warning" size="sm">
                                        {Math.round(share * 100)}% used
                                    </Badge>
                                ) : null}
                                <span className="ml-auto shrink-0 text-ink-3 tabular-nums">
                                    <span className="font-medium text-ink">{value.toLocaleString(locale)}</span>
                                    {max ? ` of ${max.toLocaleString(locale)}${suffix}` : `${suffix}, no limit`}
                                </span>
                            </div>
                            {max ? (
                                <Meter value={value} max={max} valueLabel={false} size="sm" aria-label={label} />
                            ) : null}
                            {note && share >= 0.8 ? <p className="text-meta text-ink-3">{note}</p> : null}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export { UsageCard };
export type { UsageCardProps, UsageItem };
