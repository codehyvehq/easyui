'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { selectTriggerVariants } from './select.js';

/** A month as a count of months since year 0: year × 12 + month (0 for January). */
type MonthIndex = number;

const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;

/** Reads `"YYYY-MM"`; `undefined` for anything else. */
function parseMonth(value: string | undefined): MonthIndex | undefined {
    const match = value ? MONTH.exec(value) : null;
    return match ? Number(match[1]) * 12 + Number(match[2]) - 1 : undefined;
}

/** Writes a month as `"YYYY-MM"`. */
function formatMonth(index: MonthIndex): string {
    const year = Math.floor(index / 12);
    return `${String(year).padStart(4, '0')}-${String((index % 12) + 1).padStart(2, '0')}`;
}

function toDate(index: MonthIndex): Date {
    return new Date(Math.floor(index / 12), index % 12, 1);
}

function thisMonth(): MonthIndex {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
}

type MonthPickerProps = VariantProps<typeof selectTriggerVariants> & {
    /** The chosen month as `"YYYY-MM"`; `undefined` for none. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string | undefined) => void;
    /** The earliest month that can be chosen, `"YYYY-MM"`. */
    min?: string;
    /** The latest month that can be chosen, `"YYYY-MM"`. */
    max?: string;
    /** Adds Clear under the grid while a month is chosen. */
    clearable?: boolean;
    /** Trigger text when nothing is chosen. */
    placeholder?: string;
    /** BCP 47 locale for the month names. Defaults to the one of `LocaleProvider`. */
    locale?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
    'aria-invalid'?: React.AriaAttributes['aria-invalid'];
    'aria-label'?: string;
    'aria-labelledby'?: string;
    'aria-describedby'?: string;
};

/**
 * A field that opens a year stepper and a grid of months, for a month without a day, such as when
 * a job started. The value is `"YYYY-MM"`; the popover closes on pick.
 */
function MonthPicker({
    value: valueProp,
    defaultValue,
    onValueChange,
    min,
    max,
    clearable,
    placeholder = 'Pick a month',
    locale: ownLocale,
    size = 'md',
    className,
    ...triggerProps
}: MonthPickerProps) {
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState(defaultValue);
    // Controlled with `value`, or with `onValueChange` alone (undefined is then empty); a
    // `defaultValue` keeps the value here, whether or not `onValueChange` listens.
    const controlled = valueProp !== undefined || (onValueChange !== undefined && defaultValue === undefined);
    const value = controlled ? valueProp : inner;
    const chosen = parseMonth(value);
    const lowest = parseMonth(min);
    const highest = parseMonth(max);

    const clamp = (index: MonthIndex) => Math.min(Math.max(index, lowest ?? index), highest ?? index);
    const isDisabled = (index: MonthIndex) =>
        (lowest !== undefined && index < lowest) || (highest !== undefined && index > highest);

    // The month that takes Tab focus; its year is the one shown.
    const [focus, setFocus] = React.useState<MonthIndex>(() => clamp(chosen ?? thisMonth()));
    const year = Math.floor(focus / 12);
    const gridRef = React.useRef<HTMLDivElement>(null);
    const shouldFocus = React.useRef(false);

    React.useEffect(() => {
        if (!shouldFocus.current) return;
        shouldFocus.current = false;
        gridRef.current?.querySelector<HTMLButtonElement>(`[data-month="${formatMonth(focus)}"]`)?.focus();
    }, [focus]);

    const onOpenChange = (next: boolean) => {
        if (next) setFocus(clamp(chosen ?? thisMonth()));
        setOpen(next);
    };

    const pick = (next: string | undefined) => {
        if (!controlled) setInner(next);
        onValueChange?.(next);
        setOpen(false);
    };

    const moveFocus = (index: MonthIndex) => {
        shouldFocus.current = true;
        setFocus(clamp(index));
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: MonthIndex) => {
        const keys: Record<string, () => MonthIndex> = {
            ArrowLeft: () => index - 1,
            ArrowRight: () => index + 1,
            ArrowUp: () => index - 3,
            ArrowDown: () => index + 3,
            Home: () => index - (index % 12),
            End: () => index - (index % 12) + 11,
            PageUp: () => index - 12,
            PageDown: () => index + 12,
        };
        const target = keys[event.key];
        if (!target) return;
        event.preventDefault();
        moveFocus(target());
    };

    const locale = useLocale(ownLocale);
    const shortFormat = new Intl.DateTimeFormat(locale, { month: 'short' });
    const triggerFormat = new Intl.DateTimeFormat(locale, {
        month: 'short',
        year: 'numeric',
    });
    const months = Array.from({ length: 12 }, (_, m) => year * 12 + m);

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    data-slot="month-picker-trigger"
                    data-placeholder={chosen === undefined ? '' : undefined}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    className={cn(selectTriggerVariants({ size }), 'justify-start', className)}
                    {...triggerProps}
                >
                    <CalendarIcon strokeWidth={1.75} />
                    <span className="truncate">
                        {chosen === undefined ? placeholder : triggerFormat.format(toDate(chosen))}
                    </span>
                </button>
            </PopoverTrigger>
            <PopoverContent
                aria-label="Choose a month"
                align="start"
                className="w-auto p-3"
                onOpenAutoFocus={(event) => {
                    const button = gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]');
                    if (!button) return;
                    event.preventDefault();
                    button.focus();
                }}
            >
                <div data-slot="month-picker" className="flex w-60 flex-col gap-2">
                    <div className="relative flex h-7 items-center justify-center">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Previous year"
                            disabled={lowest !== undefined && year * 12 <= lowest}
                            onClick={() => setFocus(clamp(focus - 12))}
                            className="absolute left-0"
                        >
                            <ChevronLeftIcon strokeWidth={1.75} />
                        </Button>
                        <span aria-live="polite" className="text-body font-medium text-ink tabular-nums">
                            {year}
                        </span>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Next year"
                            disabled={highest !== undefined && year * 12 + 11 >= highest}
                            onClick={() => setFocus(clamp(focus + 12))}
                            className="absolute right-0"
                        >
                            <ChevronRightIcon strokeWidth={1.75} />
                        </Button>
                    </div>
                    <div ref={gridRef} role="grid" aria-label={String(year)} className="flex flex-col gap-1">
                        {[0, 1, 2, 3].map((row) => (
                            <div key={row} role="row" className="grid grid-cols-3 gap-1">
                                {months.slice(row * 3, row * 3 + 3).map((index) => {
                                    const disabled = isDisabled(index);
                                    const selected = index === chosen;
                                    return (
                                        <div key={index} role="gridcell" aria-selected={selected || undefined}>
                                            <button
                                                type="button"
                                                data-month={formatMonth(index)}
                                                data-selected={selected || undefined}
                                                data-current={index === thisMonth() || undefined}
                                                tabIndex={index === focus ? 0 : -1}
                                                aria-disabled={disabled || undefined}
                                                aria-label={triggerFormat.format(toDate(index))}
                                                onClick={() => {
                                                    if (!disabled) pick(formatMonth(index));
                                                }}
                                                onFocus={() => setFocus(index)}
                                                onKeyDown={(event) => handleKeyDown(event, index)}
                                                className="inline-flex h-8 w-full items-center justify-center rounded-md text-body text-ink transition-colors duration-instant ease-standard outline-none hover:bg-hover focus-visible:shadow-focus aria-disabled:cursor-not-allowed aria-disabled:text-ink-3 aria-disabled:opacity-50 aria-disabled:hover:bg-transparent data-[current]:font-medium data-[current]:not-data-[selected]:text-brand-deep data-[selected]:bg-primary data-[selected]:font-medium data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary"
                                            >
                                                {shortFormat.format(toDate(index))}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                    {clearable && chosen !== undefined ? (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="self-end"
                            onClick={() => pick(undefined)}
                        >
                            Clear
                        </Button>
                    ) : null}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export { MonthPicker };
export type { MonthPickerProps };
