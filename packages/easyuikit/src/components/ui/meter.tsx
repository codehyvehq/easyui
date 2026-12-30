'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';

type MeterLevel = 'normal' | 'warn' | 'over';

/** Class variants for {@link Meter}'s track. */
const meterVariants = cva('relative w-full overflow-hidden rounded-full bg-canvas-sunken', {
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

const levelFill: Record<MeterLevel, string> = {
    normal: 'bg-brand',
    warn: 'bg-warning',
    over: 'bg-danger',
};

const levelText: Record<MeterLevel, string> = {
    normal: 'text-ink-3',
    warn: 'text-warning-ink',
    over: 'text-danger-ink',
};

type MeterProps = Omit<React.ComponentProps<'div'>, 'children'> &
    VariantProps<typeof meterVariants> & {
        /** The amount used. */
        value: number;
        /** The limit. */
        max: number;
        /** A short name shown above the bar, e.g. "Seats". */
        label?: React.ReactNode;
        /**
         * The figure shown at the right of the label row. Defaults to "value / max". Pass `false` to
         * hide it.
         */
        valueLabel?: React.ReactNode | false;
        /** Fraction of `max` at which the bar turns to warning. Default 0.8. */
        warnAt?: number;
        /** Fraction of `max` at which the bar turns to danger. Default 1. */
        overAt?: number;
    };

/**
 * Resolves which threshold a usage value sits in.
 *
 * @param value - The amount used.
 * @param max - The limit.
 * @param warnAt - Warning threshold as a fraction of `max`.
 * @param overAt - Danger threshold as a fraction of `max`.
 * @returns "normal", "warn" or "over".
 */
function getMeterLevel(value: number, max: number, warnAt = 0.8, overAt = 1): MeterLevel {
    const ratio = max > 0 ? value / max : 0;
    if (ratio >= overAt) return 'over';
    if (ratio >= warnAt) return 'warn';
    return 'normal';
}

/**
 * Usage against a limit: seats, storage, API calls. The bar turns to warning at `warnAt` and to
 * danger at `overAt`, and the figure follows.
 */
function Meter({ className, value, max, label, valueLabel, warnAt = 0.8, overAt = 1, size, ...props }: MeterProps) {
    const locale = useLocale();
    const level = getMeterLevel(value, max, warnAt, overAt);
    const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
    const figure =
        valueLabel === undefined ? `${value.toLocaleString(locale)} / ${max.toLocaleString(locale)}` : valueLabel;
    const labelId = React.useId();

    return (
        <div data-slot="meter" data-level={level} className={cn('flex w-full flex-col gap-1.5', className)} {...props}>
            {label || figure !== false ? (
                <div className="flex items-baseline justify-between gap-3 text-description">
                    {label ? (
                        <span id={labelId} data-slot="meter-label" className="truncate text-ink-2">
                            {label}
                        </span>
                    ) : (
                        <span />
                    )}
                    {figure !== false ? (
                        <span data-slot="meter-value" className={cn('shrink-0 tabular-nums', levelText[level])}>
                            {figure}
                        </span>
                    ) : null}
                </div>
            ) : null}
            <div
                role="meter"
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={max}
                aria-valuetext={`${value.toLocaleString(locale)} of ${max.toLocaleString(locale)}`}
                aria-labelledby={label ? labelId : undefined}
                data-slot="meter-track"
                className={meterVariants({ size })}
            >
                <div
                    data-slot="meter-fill"
                    className={cn(
                        'h-full rounded-full transition-[width,background-color] duration-moderate ease-standard',
                        levelFill[level],
                    )}
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}

export { Meter, meterVariants, getMeterLevel };
export type { MeterProps, MeterLevel };
