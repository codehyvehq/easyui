'use client';

import * as React from 'react';
import { CheckIcon, MinusIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Badge } from '../ui/badge.js';
import { Table, TableBody, TableCell, TableGroupRow, TableHead, TableHeader, TableRow } from '../ui/table.js';
import { SegmentedControl, SegmentedControlItem } from '../ui/segmented-control.js';

/** A billing period the plans are sold at. */
type PricingPeriod = {
    value: string;
    label: string;
    /** The saving over the shortest period, e.g. "Save 20%". */
    savings?: string;
};

/** A plan's price at one period, already formatted. */
type PricingPrice = {
    /** E.g. "$24". */
    amount: string;
    /** E.g. "per month" or "per seat / month". */
    suffix?: string;
    /** A line under the price, e.g. "$19 per month, billed yearly" or "14-day free trial". */
    note?: string;
};

/** One plan in the catalogue. */
type PricingPlan = {
    id: string;
    name: string;
    description?: string;
    /** Prices keyed by period value. A missing period reads "Not offered for this period". */
    prices: Record<string, PricingPrice | undefined>;
    /** The amounts it comes with, such as seats and storage. The same ones, in the same order, on every plan. */
    limits?: ReadonlyArray<{ label: string; value: string }>;
    /** Over the features, such as "Everything in Starter, and". */
    featuresTitle?: string;
    /** What the plan includes, one short line each. */
    features: ReadonlyArray<string>;
    /** Marks the plan most people pick. */
    featured?: boolean;
    /** Overrides the "Most popular" label on a featured plan. */
    badge?: string;
};

type PeriodSwitchProps = {
    periods: ReadonlyArray<PricingPeriod>;
    value: string;
    onValueChange: (value: string) => void;
    className?: string;
};

/**
 * The billing-period switch above the plan cards, with each period's saving. Renders nothing when
 * there is only one period.
 */
function PeriodSwitch({ periods, value, onValueChange, className }: PeriodSwitchProps) {
    if (periods.length < 2) return null;
    return (
        <SegmentedControl
            data-slot="period-switch"
            aria-label="Billing period"
            value={value}
            onValueChange={onValueChange}
            className={className}
        >
            {periods.map((period) => (
                <SegmentedControlItem key={period.value} value={period.value} className="px-3">
                    {period.label}
                    {period.savings ? (
                        <span className="text-meta font-medium text-brand-deep">{period.savings}</span>
                    ) : null}
                </SegmentedControlItem>
            ))}
        </SegmentedControl>
    );
}

type PlanCardProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    plan: PricingPlan;
    /** The period to price the card at. */
    period: string;
    /** This is the plan the workspace is on. */
    current?: boolean;
    /** The card's call to action: select, upgrade, or a disabled "Current plan". */
    action?: React.ReactNode;
};

/**
 * One plan, in the order people read it: who it is for, what it costs, its call to action, the
 * amounts it comes with, and what is in it. The parts stand at the same height in cards side by side.
 */
function PlanCard({ className, plan, period, current = false, action, ...props }: PlanCardProps) {
    const price = plan.prices[period];
    const titleId = React.useId();

    return (
        <div
            data-slot="plan-card"
            data-current={current || undefined}
            data-featured={plan.featured || undefined}
            role="group"
            aria-labelledby={titleId}
            className={cn(
                'row-span-5 grid grid-rows-subgrid gap-0 rounded-card border bg-surface shadow-2xs',
                plan.featured ? 'border-brand shadow-[inset_0_0_0_1px_var(--color-brand)]' : 'border-line',
                className,
            )}
            {...props}
        >
            <div className="flex flex-col gap-1 px-5 pt-5">
                <div className="flex min-h-6 items-center justify-between gap-3">
                    <h3 id={titleId} className="min-w-0 text-section-title wrap-anywhere text-ink">
                        {plan.name}
                    </h3>
                    {current ? (
                        <Badge size="sm" className="shrink-0">
                            Current plan
                        </Badge>
                    ) : plan.featured ? (
                        <Badge tone="brand" size="sm" className="max-w-1/2 shrink-0">
                            {plan.badge ?? 'Most popular'}
                        </Badge>
                    ) : null}
                </div>
                {plan.description ? (
                    <p className="text-description text-pretty text-ink-3">{plan.description}</p>
                ) : null}
            </div>

            <div className="flex flex-col px-5 pt-4">
                {price ? (
                    <>
                        <div className="flex flex-wrap items-baseline gap-x-1.5">
                            <span className="text-h3 font-medium whitespace-nowrap text-ink tabular-nums">
                                {price.amount}
                            </span>
                            {price.suffix ? <span className="text-description text-ink-3">{price.suffix}</span> : null}
                        </div>
                        {price.note ? <span className="text-meta text-ink-3">{price.note}</span> : null}
                    </>
                ) : (
                    <>
                        <span className="text-h3 font-medium text-ink-3">—</span>
                        <span className="text-meta text-ink-3">Not offered for this period</span>
                    </>
                )}
            </div>

            <div className="flex flex-col px-5 pt-4 [&>*]:w-full">{action}</div>

            <div className="px-5 pt-5">
                {plan.limits?.length ? (
                    <dl className="flex flex-col divide-y divide-line-2 border-y border-line-2">
                        {plan.limits.map(({ label, value }) => (
                            <div key={label} className="flex h-9 items-center justify-between gap-3 text-description">
                                <dt className="truncate text-ink-3">{label}</dt>
                                <dd className="shrink-0 font-medium text-ink tabular-nums">{value}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
            </div>

            <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
                {plan.featuresTitle ? (
                    <p className="text-description font-medium text-ink">{plan.featuresTitle}</p>
                ) : null}
                <ul className="flex flex-col gap-2">
                    {plan.features.map((feature, index) => (
                        // While they are typed, two lines can be the same.
                        <li key={index} className="flex items-start gap-2 text-description wrap-anywhere text-ink-2">
                            <CheckIcon
                                aria-hidden="true"
                                strokeWidth={2}
                                className="mt-0.5 size-4 shrink-0 text-brand-deep"
                            />
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

type PlanCardsProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    plans: ReadonlyArray<PricingPlan>;
    period: string;
    /** The id of the plan the workspace is on. */
    currentPlan?: string;
    /** Renders a card's call to action for its price at the period. */
    renderAction?: (plan: PricingPlan, price: PricingPrice | undefined) => React.ReactNode;
};

/** A grid of {@link PlanCard}s priced at one period. Pair it with a {@link PeriodSwitch}. */
function PlanCards({ className, plans, period, currentPlan, renderAction, ...props }: PlanCardsProps) {
    return (
        <div data-slot="plan-cards" className={cn('grid gap-4 md:grid-cols-2 lg:grid-cols-3', className)} {...props}>
            {plans.map((plan) => (
                <PlanCard
                    key={plan.id}
                    plan={plan}
                    period={period}
                    current={plan.id === currentPlan}
                    action={renderAction?.(plan, plan.prices[period])}
                />
            ))}
        </div>
    );
}

/** What a plan has of one feature: a check, a dash, or an amount. */
type PlanComparisonValue = boolean | string;

type PlanComparisonProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** Names the table for screen readers. */
    label?: string;
    /** The plans, in the order of the cards. */
    plans: ReadonlyArray<{ id: string; name: string; price?: string }>;
    /** The features in groups. `values` is keyed by the plan's id. */
    groups: ReadonlyArray<{
        title: string;
        rows: ReadonlyArray<{ label: string; hint?: string; values: Record<string, PlanComparisonValue> }>;
    }>;
    /** The plan the workspace is on. */
    currentPlan?: string;
};

/** Every feature of the plans side by side, under the cards, for those who read it all. */
function PlanComparison({
    label = 'Compare plans',
    plans,
    groups,
    currentPlan,
    className,
    ...props
}: PlanComparisonProps) {
    return (
        <div
            data-slot="plan-comparison"
            className={cn('overflow-hidden rounded-card border border-line bg-surface shadow-2xs', className)}
            {...props}
        >
            <Table aria-label={label} className="min-w-[34rem] table-fixed">
                <TableHeader>
                    <TableRow>
                        <TableHead scope="col" className="sticky left-0 z-raised w-36 bg-surface-sunken sm:w-2/5">
                            Feature
                        </TableHead>
                        {plans.map((plan) => (
                            <TableHead key={plan.id} scope="col">
                                <span className="flex items-center gap-1.5">
                                    <span className="font-medium text-ink">{plan.name}</span>
                                    {plan.id === currentPlan ? <span>Current</span> : plan.price}
                                </span>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {groups.map((group) => (
                        <React.Fragment key={group.title}>
                            <TableGroupRow colSpan={plans.length + 1} title={group.title} />
                            {group.rows.map((row) => (
                                <TableRow key={row.label}>
                                    <th
                                        scope="row"
                                        className="sticky left-0 z-raised h-11 bg-surface px-4 py-2 text-left font-normal whitespace-normal"
                                    >
                                        <span className="block text-description text-ink">{row.label}</span>
                                        {row.hint ? (
                                            <span className="block text-meta text-ink-3">{row.hint}</span>
                                        ) : null}
                                    </th>
                                    {plans.map((plan) => {
                                        const value = row.values[plan.id] ?? false;
                                        return (
                                            <TableCell key={plan.id} className="tabular-nums">
                                                {typeof value === 'string' ? (
                                                    value
                                                ) : value ? (
                                                    <>
                                                        <CheckIcon
                                                            aria-hidden
                                                            strokeWidth={2}
                                                            className="size-4 text-brand-deep"
                                                        />
                                                        <span className="sr-only">Included</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <MinusIcon
                                                            aria-hidden
                                                            strokeWidth={1.75}
                                                            className="size-4 text-ink-5"
                                                        />
                                                        <span className="sr-only">Not included</span>
                                                    </>
                                                )}
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export { PlanCards, PlanCard, PlanComparison, PeriodSwitch };
export type {
    PlanComparisonProps,
    PlanComparisonValue,
    PlanCardsProps,
    PlanCardProps,
    PeriodSwitchProps,
    PricingPlan,
    PricingPeriod,
    PricingPrice,
};
